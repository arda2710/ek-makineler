/* Kutuyu taşı (Yürüyen Bant, 2026-12-28). Ağ isteği yok, localStorage yok, global ad yalnız BANT_AYAR.
 * Bitti ekranında "Kutuyu taşı" düğmesi çıkar. 32 bakla çizimdeki yolda yürür (cizim/palet.py: dizilim), tekerler onunla döner.
 * Karar Arduino kodundaki mantıkla AYNI: üst üste 3 okuma "yakın" derse motor durur, üst üste 3 okuma "yakın değil" derse yürür.
 * Birim mm, +Y yukarı, +Z ön. */
(function () {
  'use strict';
  const S = window.YELSITE;
  if (!S || !S.olay || typeof S.ic !== 'function') return;

  const AYAR = Object.assign({
    bakla: 32, adim: 12, mafsal: 2, tx: 48, ay: 44, z: 76, ro: 30.754985,   // palet yolu (cizim/palet.py)
    donenMotor: ['teker_motor', 'aks_motor', 'burc_motor'], donenBos: ['teker_bos', 'aks_bos', 'burc_bos'],
    kutuX: -30, kutuOkuma: 41.6,       // çizimde kutunun yeri ve sensörün ona ölçtüğü uzaklık (mm)
    koyX: 40, sensorGoz: [-82.6, 92, 80], sensorKoniDerece: 30,
    durCm: 5, ustUste: 3, okumaMs: 60,
    bantHizMmSn: 40,                   // yaklaşık: gerçek hız HIZ değerine ve yüke bağlı
    kamera: { konum: [-170, 210, 430], hedef: [-8, 58, 40] },
    dtTavan: 0.05,
  }, window.BANT_AYAR || {});
  window.BANT_AYAR = AYAR;

  const KOD = [
    '#include <Deneyap_CiftKanalliMotorSurucu.h>   // M20 motor sürücü kütüphanesi',
    '',
    'DualMotorDriver MotorSurucu;    // M20 (I2C adresi 0x16)',
    '',
    'const int TRIG = D9;            // sensöre "ses gönder" der',
    'const int ECHO = D10;           // sesin dönüşü buradan gelir (1k + 2k dirençten geçerek)',
    '',
    'const float DUR_CM = ' + AYAR.durCm.toFixed(1) + ';       // kutu bundan yakınsa bant durur (kendi bandında ölç, buraya yaz)',
    'const int   HIZ    = 40;        // motor hızı (%)',
    '',
    'bool duruyor = false;           // bant şimdi duruyor mu?',
    'int  sayac   = 0;               // üst üste kaç okuma "değiş" dedi?',
    '',
    'float oku() {                   // kutu kaç santimetre uzakta?',
    '  digitalWrite(TRIG, LOW);',
    '  delayMicroseconds(3);',
    '  digitalWrite(TRIG, HIGH);     // kısa bir ses gönder',
    '  delayMicroseconds(10);',
    '  digitalWrite(TRIG, LOW);',
    '  long sure = pulseIn(ECHO, HIGH, 25000);   // ses kaç mikrosaniyede döndü?',
    '  if (sure == 0) return -1;     // ses dönmedi',
    '  return sure * 0.0343 / 2;     // ses 1 mikrosaniyede 0,0343 cm gider; gidip geldiği için ikiye böl',
    '}',
    '',
    'void dur() {',
    '  MotorSurucu.MotorDrive(MOTOR1, 0, 1);',
    '}',
    '',
    'void setup() {',
    '  Serial.begin(115200);',
    '  pinMode(TRIG, OUTPUT);',
    '  pinMode(ECHO, INPUT);',
    '  while (!MotorSurucu.begin(0x16)) {          // bağlanamazsa her saniye yaz ve yeniden dene',
    '    Serial.println("Motor surucuye I2C baglantisi basarisiz");',
    '    delay(1000);',
    '  }',
    '  dur();',
    '}',
    '',
    'void loop() {',
    '  float cm = oku();',
    '  Serial.println(cm);',
    '  bool yakin = (cm > 0 && cm < DUR_CM);       // kutu sensörün önünde mi?',
    '',
    '  if (yakin != duruyor) sayac++;              // durum değişecek gibi: say',
    '  else sayac = 0;',
    '  if (sayac >= ' + AYAR.ustUste + ') {                         // tek bir yanlış okumaya kanma',
    '    duruyor = yakin;',
    '    sayac = 0;',
    '  }',
    '',
    '  if (duruyor) dur();                         // kutu geldi: bekle',
    '  else MotorSurucu.MotorDrive(MOTOR1, HIZ, 0);   // bant yürüsün',
    '  delay(' + AYAR.okumaMs + ');                                  // önceki sesin yankısı bitsin',
    '}',
    '',
    '// TASLAK: gerçek parçada denenmedi. Bant boşken Seri Port Ekranı\'ndaki sayılara bak: hepsi DUR_CM\'den büyük olmalı.',
    '// Bant ters yöne yürürse M20\'nin AO vidalarındaki iki jumper\'ın yerini değiştir.',
  ].join('\n');

  let ic = null, T = null, r3 = null, aktif = false, kutu = null, dugme = null, sahneEl = null, olcuEl = null;
  let sahne = null, koni = null, cizgi = null, nokta = null, baklaD = [], motorD = [], bosD = [], kutuD = null, SS = [], saklanan = null, raf = 0, sonZ = 0;
  const el = {}, D = { yol: 0, x: null, dus: 0, cm: null, duruyor: false, sayac: 0, ms: 0, sonOku: 0 };
  const rad = Math.PI / 180, vir = (v) => v.toFixed(1).replace('.', ',');
  const uzak = (x) => (AYAR.kutuOkuma + x - AYAR.kutuX) / 10;                  // cm

  // ------------------------------------------------------------------ palet yolu (cizim/palet.py ile aynı)
  const DUZ = 2 * AYAR.tx, YAY = Math.PI * AYAR.ro, TUR = 2 * (DUZ + YAY);
  function yer(s) {
    const { tx, ay, ro } = AYAR; s = ((s % TUR) + TUR) % TUR;
    if (s < DUZ) return [-tx + s, ay + ro];
    if (s < DUZ + YAY) { const a = Math.PI / 2 - (s - DUZ) / ro; return [tx + ro * Math.cos(a), ay + ro * Math.sin(a)]; }
    if (s < 2 * DUZ + YAY) return [tx - (s - DUZ - YAY), ay - ro];
    const a = -Math.PI / 2 - (s - 2 * DUZ - YAY) / ro; return [-tx + ro * Math.cos(a), ay + ro * Math.sin(a)];
  }
  function yolKur() {
    SS = [0];
    for (let i = 0; i < AYAR.bakla; i++) { const a = yer(SS[i]); let lo = SS[i] + AYAR.adim * 0.9, hi = SS[i] + AYAR.adim * 1.2; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2, b = yer(m); if (Math.hypot(b[0] - a[0], b[1] - a[1]) < AYAR.adim) lo = m; else hi = m; } SS.push(lo); }
  }
  function paletPoz(u) {                                           // u = bandın sola yürüdüğü yol; u = 0 çizimdeki duruş
    const e = new T.Vector3(0, 0, 1);
    baklaD.forEach((d, i) => { const a = yer(SS[i] - u), b = yer(SS[i + 1] - u), t = Math.atan2(b[1] - a[1], b[0] - a[0]);
      d.nesne.position.set((a[0] + b[0]) / 2 + AYAR.mafsal * Math.sin(t), (a[1] + b[1]) / 2 - AYAR.mafsal * Math.cos(t), AYAR.z); d.nesne.quaternion.setFromAxisAngle(e, t); });
    const q = new T.Quaternion().setFromAxisAngle(e, u / AYAR.ro); motorD.concat(bosD).forEach((d) => { d.nesne.quaternion.copy(q).multiply(d.tabanQ); });   // üst yan sola: önden bakınca saat yönünün tersi
  }

  // ------------------------------------------------------------------ sahne
  function sahneKur() {
    sahne = new T.Group(); sahne.name = 'yb_sahne';
    const masa = new T.Mesh(new T.BoxGeometry(400, 4, 470), new T.MeshStandardMaterial({ color: 0xdfe6ea, roughness: 0.9 })); masa.position.set(20, -2.6, -45); masa.receiveShadow = true; masa.userData.br = 1; sahne.add(masa);
    const kg = new T.ConeGeometry(1, 1, 28, 1, true).translate(0, -0.5, 0).rotateZ(Math.PI / 2);   // tepe sensörde, taban sağda
    koni = new T.Mesh(kg, new T.MeshBasicMaterial({ color: 0x3aa655, transparent: true, opacity: 0.2, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
    cizgi = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(), new T.Vector3(1, 0, 0)]), new T.LineBasicMaterial({ color: 0x3aa655, transparent: true, opacity: 0.85, toneMapped: false }));
    nokta = new T.Mesh(new T.SphereGeometry(2, 14, 10), new T.MeshBasicMaterial({ color: 0x3aa655, toneMapped: false }));
    koni.renderOrder = 5; cizgi.renderOrder = nokta.renderOrder = 6; koni.position.fromArray(AYAR.sensorGoz); cizgi.position.fromArray(AYAR.sensorGoz);
    [koni, cizgi, nokta].forEach((o) => { o.userData.br = 1; o.raycast = () => {}; sahne.add(o); });
    const al = (L) => L.map((a) => r3.adla.get(a)).filter((d) => d && d.nesne);
    baklaD = al(Array.from({ length: AYAR.bakla }, (_, i) => 'bakla_' + String(i).padStart(2, '0'))); motorD = al(AYAR.donenMotor); bosD = al(AYAR.donenBos); kutuD = r3.adla.get('kutu');
    if (baklaD.length !== AYAR.bakla || motorD.length !== 3 || bosD.length !== 3 || !kutuD) console.error('bant: eksik düğüm');
    yolKur(); r3.sahne.add(sahne);
  }
  function ciz() {
    paletPoz(D.yol);
    const var_ = D.x !== null; kutuD.nesne.visible = var_; [koni, cizgi, nokta].forEach((o) => { o.visible = var_; }); olcuEl.hidden = !var_;
    if (!var_) return;
    kutuD.nesne.position.copy(kutuD.taban); kutuD.nesne.position.x = D.x; kutuD.nesne.position.y += D.dus;
    const uz = uzak(D.x) * 10, r = Math.tan(AYAR.sensorKoniDerece / 2 * rad) * uz, c = D.duruyor ? 0xc4281c : 0x3aa655, g = AYAR.sensorGoz;
    koni.scale.set(uz, r, r); cizgi.scale.set(uz, 1, 1); nokta.position.set(g[0] + uz, g[1], g[2]); [koni, cizgi, nokta].forEach((o) => o.material.color.setHex(c));
    const v = new T.Vector3(g[0] + uz / 2, g[1] + 34, g[2]).project(r3.kamera), w = r3.tuval.clientWidth, h = r3.tuval.clientHeight;
    olcuEl.style.left = (v.x + 1) / 2 * w + 'px'; olcuEl.style.top = (1 - v.y) / 2 * h + 'px'; olcuEl.textContent = vir(uz / 10) + ' cm';
  }

  // ------------------------------------------------------------------ arayüz
  function kutuYer() {                                             // kutu yazı alanının altında durur: 3B sahneyi hiç örtmez (bilgisayar, telefon, yan çevrilmiş telefon)
    const p = document.getElementById('panel'); if (!p || kutu.hidden) return;
    const q = p.getBoundingClientRect(), s = kutu.style;
    s.position = 'fixed'; s.zIndex = '30'; s.right = 'auto'; s.left = q.left + 8 + 'px'; s.width = q.width - 16 + 'px'; s.bottom = innerHeight - q.bottom + 8 + 'px'; s.maxHeight = q.height - 16 + 'px';
  }
  window.addEventListener('resize', () => { if (aktif) kutuYer(); });
  function kutuKur() {
    kutu = document.createElement('section'); kutu.id = 'as-kutu'; kutu.setAttribute('aria-label', 'Kutuyu taşı'); kutu.hidden = true;
    kutu.innerHTML =
      '<div class="as-ust"><h2>Kutuyu taşı</h2><button type="button" class="as-kapat" id="as-kapat">Bitir</button></div>' +
      '<p class="as-ipucu">Banda bir kutu koy. Sensör kutuyu yakında görünce bant durur. Kutuyu alınca yeniden yürür.</p>' +
      '<div class="as-dugmeler"><button type="button" class="as-b as-kat" id="yb-koy">Kutuyu koy</button><button type="button" class="as-b as-kat" id="yb-al">Kutuyu al</button></div>' +
      '<div class="as-okuma"><span class="as-ad">Mesafe</span><span class="as-cubuk"><i id="yb-c"></i><u id="yb-i"></u></span><b id="yb-d">—</b></div>' +
      '<p class="as-karar" id="yb-karar" role="status" aria-live="polite" data-k="gidiyor">Bant yürüyor</p>' +
      '<p class="as-pay">Karar: mesafe üst üste ' + AYAR.ustUste + ' kez <code>' + AYAR.durCm + ' cm</code>’den küçük okunursa bant durur.</p>' +
      '<details class="as-kod"><summary>Arduino kodu</summary><pre id="as-kod"></pre><p class="as-pay">' + AYAR.durCm + ' cm çizimden alındı. Kendi bandında ölçüp koda yazmalısın.</p></details>';
    sahneEl.appendChild(kutu);
    kutu.querySelector('#as-kod').textContent = KOD;
    ['yb-koy', 'yb-al', 'yb-c', 'yb-i', 'yb-d', 'yb-karar'].forEach((k) => { el[k] = kutu.querySelector('#' + k); });
    el['yb-i'].style.left = AYAR.durCm / 12 * 100 + '%';
    kutu.querySelector('#as-kapat').addEventListener('click', bitir);
    el['yb-koy'].addEventListener('click', () => { if (aktif && D.x === null) { D.x = AYAR.koyX; D.dus = 34; } });
    el['yb-al'].addEventListener('click', () => { if (aktif && D.x !== null) { D.x = null; D.cm = null; } });
    olcuEl = document.createElement('div'); olcuEl.className = 'as-olcu'; olcuEl.id = 'as-olcu'; olcuEl.hidden = true; olcuEl.setAttribute('aria-hidden', 'true'); sahneEl.appendChild(olcuEl);
  }
  function kare(z) {
    raf = 0; if (!aktif) return;
    const dt = sonZ ? Math.min(AYAR.dtTavan, (z - sonZ) / 1000) : 1 / 60; sonZ = z; D.ms += dt * 1000;
    if (D.dus > 0) D.dus = Math.max(0, D.dus - 130 * dt);
    if (D.ms - D.sonOku >= AYAR.okumaMs) {                         // Arduino döngüsü: oku, say, karar ver
      D.sonOku = D.ms; D.cm = D.x === null ? null : uzak(D.x); const yakin = D.cm !== null && D.cm < AYAR.durCm;
      if (yakin !== D.duruyor) D.sayac++; else D.sayac = 0;
      if (D.sayac >= AYAR.ustUste) { D.duruyor = yakin; D.sayac = 0; }
    }
    if (!D.duruyor) { const y = AYAR.bantHizMmSn * dt; D.yol = (D.yol + y) % (TUR * 1000); if (D.x !== null && D.dus === 0) D.x -= y; }
    ciz(); guncelle(); ic.iste(); raf = requestAnimationFrame(kare);
  }
  function guncelle() {
    const yaz = D.duruyor ? 'Kutu geldi: bant durdu' : D.x === null ? 'Bant yürüyor, kutu yok' : 'Kutu taşınıyor';
    el['yb-d'].textContent = D.cm === null ? 'kutu yok' : vir(D.cm) + ' cm'; el['yb-c'].style.width = D.cm === null ? '100%' : Math.min(100, D.cm / 12 * 100).toFixed(1) + '%';
    if (el['yb-karar'].textContent !== yaz) { el['yb-karar'].textContent = yaz; el['yb-karar'].dataset.k = D.duruyor ? 'asagida' : 'gidiyor'; }
    el['yb-koy'].disabled = D.x !== null; el['yb-al'].disabled = D.x === null; kutu.dataset.yol = D.yol.toFixed(1); kutu.dataset.duruyor = D.duruyor ? '1' : '0';
  }

  // ------------------------------------------------------------------ gölge, başla, bitir
  function golge(ac) {
    const rn = r3.renderer, s = saklanan;
    if (ac) {
      s.gh = rn.shadowMap.enabled; s.gt = rn.shadowMap.type; rn.shadowMap.enabled = true; rn.shadowMap.type = T.PCFShadowMap;
      let isik = null; r3.sahne.traverse((o) => { if (o.isDirectionalLight && !isik) isik = o; });
      if (isik) {
        s.isik = { o: isik, p: isik.position.clone(), g: isik.castShadow }; const yon = isik.position.clone().normalize(), m = new T.Vector3(0, 50, 0);
        isik.target.position.copy(m); r3.sahne.add(isik.target); isik.target.updateMatrixWorld(); isik.position.copy(m).addScaledVector(yon, 900); isik.castShadow = true; isik.shadow.mapSize.set(2048, 2048);
        const c = isik.shadow.camera; c.left = c.bottom = -330; c.right = c.top = 330; c.near = 100; c.far = 1800; c.updateProjectionMatrix(); isik.shadow.bias = -0.0006; isik.shadow.normalBias = 0.7; isik.shadow.radius = 3;
      }
      r3.sahne.traverse((o) => { if (o.isMesh && !o.userData.br && o.material && !o.material.transparent && !o.material.isShaderMaterial) { o.castShadow = true; o.receiveShadow = true; } });
    } else {
      if (s.isik) { s.isik.o.castShadow = s.isik.g; s.isik.o.position.copy(s.isik.p); r3.sahne.remove(s.isik.o.target); }
      rn.shadowMap.enabled = !!s.gh; rn.shadowMap.type = s.gt;
    }
    r3.sahne.traverse((o) => { if (o.material) [].concat(o.material).forEach((m) => { m.needsUpdate = true; }); });
  }
  function basla() {
    if (aktif) return;
    ic = S.ic(); T = ic.T; r3 = ic.r3; if (!r3 || !r3.dugumler || !r3.dugumler.length || S.ekran() !== 'bitti') return;
    if (!sahne) sahneKur();
    aktif = true; sonZ = 0; Object.assign(D, { yol: 0, x: null, dus: 0, cm: null, duruyor: false, sayac: 0, ms: 0, sonOku: 0 }); sahne.visible = true;
    saklanan = { p: r3.kamera.position.clone(), h: r3.kontrol.target.clone(), sinir: r3.sinir, golgeler: r3.golgeler.map((g) => g.visible) };
    r3.golgeler.forEach((g) => { g.visible = false; }); r3.sinir = new T.Box3(new T.Vector3(-180, -5, -280), new T.Vector3(220, 160, 190)); r3.kamGecis = null; golge(true);
    const k = AYAR.kamera, h = new T.Vector3().fromArray(k.hedef), v = new T.Vector3().fromArray(k.konum).sub(h), oran = r3.tuval.clientWidth / Math.max(1, r3.tuval.clientHeight);
    if (oran < 1) v.multiplyScalar(1.3);
    r3.kamera.position.copy(h).add(v); r3.kontrol.target.copy(h); r3.kontrol.update();
    kutu.hidden = false; dugme.hidden = true; kutuYer(); document.documentElement.dataset.gecir = '1';
    ciz(); guncelle(); ic.iste(); raf = requestAnimationFrame(kare);
  }
  function bitir() {
    if (!aktif) return;
    aktif = false; if (raf) cancelAnimationFrame(raf); raf = 0;
    baklaD.concat(motorD, bosD, [kutuD]).forEach((d) => { d.nesne.position.copy(d.taban); d.nesne.quaternion.copy(d.tabanQ); }); kutuD.nesne.visible = true; sahne.visible = false; olcuEl.hidden = true;
    golge(false); r3.golgeler.forEach((g, i) => { g.visible = saklanan.golgeler[i]; }); r3.sinir = saklanan.sinir;
    r3.kamera.position.copy(saklanan.p); r3.kontrol.target.copy(saklanan.h); r3.kontrol.update();
    kutu.hidden = true; delete document.documentElement.dataset.gecir; ekranDugmesi(); ic.iste();
  }
  function ekranDugmesi() { dugme.hidden = aktif || S.ekran() !== 'bitti'; }
  function baslat() {
    sahneEl = document.getElementById('sahne'); if (!sahneEl) return;
    kutuKur();
    dugme = document.createElement('button'); dugme.type = 'button'; dugme.id = 'as-dugme'; dugme.className = 'as-dugme'; dugme.hidden = true;
    dugme.innerHTML = '<span aria-hidden="true">&#9654;</span> Kutuyu taşı'; dugme.addEventListener('click', basla); sahneEl.appendChild(dugme);
    S.olay.on('ekran', (v) => { if (aktif && v && v.kimlik !== 'bitti') bitir(); ekranDugmesi(); });
    S.olay.on('hazir', ekranDugmesi); ekranDugmesi();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', baslat); else baslat();
})();
