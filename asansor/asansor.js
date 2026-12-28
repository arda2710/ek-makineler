/* Kata çağır (İki Katlı Asansör, 2026-12-23). Ağ isteği yok, localStorage yok, global ad yalnız ASANSOR_AYAR.
 * Bitti ekranında "Kata çağır" düğmesi çıkar. Kabin, ip ve makara çizimdeki kuralla hareket eder (cizim/asansor.py: kabin_poz).
 * Karar Arduino kodundaki mantıkla AYNI: düğmeye basılınca motor döner, mesafe o katın değerine gelince durur;
 *   sensör okuyamazsa ya da SURE_MS dolarsa motor yine durur.
 * Birim mm, +Y yukarı, +Z ön. */
(function () {
  'use strict';
  const S = window.YELSITE;
  if (!S || !S.olay || typeof S.ic !== 'function') return;

  const AYAR = Object.assign({
    kabinDugumleri: ['kizak1_on', 'kizak1_arka', 'kizak2_on', 'kizak2_arka', 'pim_kizak1_-32', 'pim_kizak1_32', 'pim_kizak2_-32', 'pim_kizak2_32', 'kabin_sag', 'kabin_sol',
      'pim_kabin_sag56', 'pim_kabin_sag88', 'pim_kabin_sol56', 'pim_kabin_sol88', 'pim_taban_sag', 'pim_taban_sol', 'kabin_taban', 'kabin_karton', 'ip_pimi'],
    aksDugumleri: ['aks', 'burc_ic', 'burc_dis'],
    kat1Y: 56, kat2Y: 128,             // kabin tabanının merkezi (çizim: KAT1, KAT2)
    aks: [-8, 196], ipYaricap: 2.9, ipZ: 72.6, ipAdim: 1.05, ipTur0: 1.5, kizak: 32, pimZ: 74, pimYaricap: 3.7,   // ip kuralı
    sensorGoz: [0, 25.2, 96],          // iki gözün ortası (mm)
    okuma1: 34.8, okuma2: 99.5,        // çizimdeki ses konisi ölçümü (mm); arası doğrusal
    sensorKoniDerece: 30,
    esik1Cm: 3.5, esik2Cm: 9.9, sureMs: 8000, okumaMs: 60,
    kabinHizMmSn: 30,                  // yaklaşık: gerçek hız HIZ değerine ve yüke bağlı
    kamera: { konum: [-250, 200, 500], hedef: [24, 98, 40] },
    dtTavan: 0.05,
  }, window.ASANSOR_AYAR || {});
  window.ASANSOR_AYAR = AYAR;

  const KOD = [
    '#include <Deneyap_CiftKanalliMotorSurucu.h>   // M20 motor sürücü kütüphanesi',
    '',
    'DualMotorDriver MotorSurucu;    // M20 (I2C adresi 0x16)',
    '',
    'const int TRIG  = D9;           // sensöre "ses gönder" der',
    'const int ECHO  = D10;          // sesin dönüşü buradan gelir (1k + 2k dirençten geçerek)',
    'const int KAT1  = A1;           // mavi düğme: 1. kat',
    'const int KAT2  = A0;           // sarı düğme: 2. kat',
    '',
    'const float KAT1_CM = ' + AYAR.esik1Cm + ';      // kabin 1. kattayken okunan mesafe (kendi asansöründe ölç, buraya yaz)',
    'const float KAT2_CM = ' + AYAR.esik2Cm + ';      // kabin 2. kattayken okunan mesafe (kendi asansöründe ölç, buraya yaz)',
    'const int   HIZ     = 40;       // motor hızı (%)',
    'const unsigned long SURE_MS = ' + AYAR.sureMs + ';   // bu süre dolarsa motor her durumda durur',
    '',
    'float oku() {                   // kabin kaç santimetre yukarıda?',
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
    'void kataGit(bool yukari) {',
    '  unsigned long bas = millis();',
    '  while (millis() - bas < SURE_MS) {',
    '    float cm = oku();',
    '    Serial.println(cm);',
    '    if (cm < 0) break;                          // sensör göremiyor: güvenlik için dur',
    '    if (yukari && cm >= KAT2_CM) break;         // 2. kata geldi',
    '    if (!yukari && cm <= KAT1_CM) break;        // 1. kata indi',
    '    MotorSurucu.MotorDrive(MOTOR1, HIZ, yukari ? 0 : 1);   // ipi sar ya da bırak',
    '    delay(' + AYAR.okumaMs + ');                                  // önceki sesin yankısı bitsin',
    '  }',
    '  dur();',
    '}',
    '',
    'void setup() {',
    '  Serial.begin(115200);',
    '  pinMode(TRIG, OUTPUT);',
    '  pinMode(ECHO, INPUT);',
    '  pinMode(KAT1, INPUT_PULLUP);  // basılı değilken HIGH, basınca LOW',
    '  pinMode(KAT2, INPUT_PULLUP);',
    '  while (!MotorSurucu.begin(0x16)) {          // bağlanamazsa her saniye yaz ve yeniden dene',
    '    Serial.println("Motor surucuye I2C baglantisi basarisiz");',
    '    delay(1000);',
    '  }',
    '  dur();',
    '}',
    '',
    'void loop() {',
    '  if (digitalRead(KAT1) == LOW) kataGit(false);',
    '  if (digitalRead(KAT2) == LOW) kataGit(true);',
    '  delay(20);',
    '}',
    '',
    '// TASLAK: gerçek parçada denenmedi. Önce kabini elinle iki kata götür, Seri Port Ekranı\'ndaki sayıları KAT1_CM ve KAT2_CM\'ye yaz.',
    '// Kabin ters yöne giderse M20\'nin AO vidalarındaki iki jumper\'ın yerini değiştir.',
  ].join('\n');

  let ic = null, T = null, r3 = null, aktif = false, kutu = null, dugme = null, sahneEl = null, olcuEl = null;
  let sahne = null, yolcu = null, koni = null, cizgi = null, nokta = null, ipM = null, ipD = null, kabinD = [], aksD = [], ipY = null, saklanan = null, raf = 0, sonZ = 0;
  const el = {}, D = { y: 56, hedef: 0, bas: 0, ms: 0, sonOku: 0, cm: null, not: '' };
  const kis = (x, lo, hi) => Math.min(hi, Math.max(lo, x)), rad = Math.PI / 180;
  const olc = (y) => (AYAR.okuma1 + (y - AYAR.kat1Y) / (AYAR.kat2Y - AYAR.kat1Y) * (AYAR.okuma2 - AYAR.okuma1)) / 10;   // cm
  const turu = (y) => AYAR.ipTur0 + (y - AYAR.kat1Y) / (2 * Math.PI * AYAR.ipYaricap);

  // ------------------------------------------------------------------ sahne
  function M(renk, ek) { return new T.MeshStandardMaterial(Object.assign({ color: renk, roughness: 0.45 }, ek || {})); }
  function koy(g, geo, malz, x, y, z) { const m = new T.Mesh(geo, malz); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; m.userData.br = 1; g.add(m); return m; }
  function yolcuKur() {                                            // küçük LEGO yolcu: kabin kartonunun üstünde durur
    const g = new T.Group(), sari = M(0xf5cd2a), mavi = M(0x1e5aa8), kir = M(0xc4281c), koyu = M(0x23180f), k = (a, b, c) => new T.BoxGeometry(a, b, c);
    koy(g, k(7, 13, 7), mavi, -4, 6.5, 0); koy(g, k(7, 13, 7), mavi, 4, 6.5, 0); koy(g, k(16, 3, 7.4), mavi, 0, 14, 0);
    const govde = new T.CylinderGeometry(7.4, 10.4, 13, 4, 1).rotateY(Math.PI / 4).scale(1, 1, 0.55); koy(g, govde, kir, 0, 22, 0);
    for (const s of [-1, 1]) { const kol = koy(g, new T.CylinderGeometry(2.2, 2.4, 12, 12), kir, 9 * s, 21, 1); kol.rotation.z = 0.24 * s; koy(g, new T.SphereGeometry(2.4, 12, 10), sari, 10.6 * s, 14.6, 1.4); }
    koy(g, new T.CylinderGeometry(5, 5, 8.6, 24), sari, 0, 33, 0); koy(g, new T.CylinderGeometry(2.4, 2.4, 1.8, 16), sari, 0, 38.2, 0);
    for (const s of [-1, 1]) koy(g, new T.SphereGeometry(0.7, 8, 8), koyu, 1.8 * s, 34, 4.8);
    const ag = koy(g, new T.TorusGeometry(2, 0.35, 6, 14, Math.PI), koyu, 0, 32.6, 4.9); ag.rotation.z = Math.PI;
    g.traverse((o) => { o.raycast = () => {}; });
    return g;
  }
  function sahneKur() {
    sahne = new T.Group(); sahne.name = 'as_sahne';
    koy(sahne, new T.BoxGeometry(400, 4, 470), M(0xdfe6ea, { roughness: 0.9 }), 40, -2.6, -45).castShadow = false;
    yolcu = yolcuKur(); sahne.add(yolcu);
    const kg = new T.ConeGeometry(1, 1, 28, 1, true).translate(0, -0.5, 0).rotateX(Math.PI);   // tepe sensörde, taban yukarıda
    koni = new T.Mesh(kg, new T.MeshBasicMaterial({ color: 0x3aa655, transparent: true, opacity: 0.2, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
    koni.renderOrder = 5; koni.position.fromArray(AYAR.sensorGoz); sahne.add(koni);
    cizgi = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(), new T.Vector3(0, 1, 0)]), new T.LineBasicMaterial({ color: 0x3aa655, transparent: true, opacity: 0.85, toneMapped: false }));
    cizgi.position.fromArray(AYAR.sensorGoz); cizgi.renderOrder = 6; sahne.add(cizgi);
    nokta = new T.Mesh(new T.SphereGeometry(2, 14, 10), new T.MeshBasicMaterial({ color: 0x3aa655, toneMapped: false })); nokta.renderOrder = 6; sahne.add(nokta);
    [koni, cizgi, nokta].forEach((o) => { o.userData.br = 1; o.raycast = () => {}; });
    const al = (L) => L.map((a) => r3.adla.get(a)).filter((d) => d && d.nesne);
    kabinD = al(AYAR.kabinDugumleri); aksD = al(AYAR.aksDugumleri); ipD = r3.adla.get('ip');
    if (kabinD.length !== AYAR.kabinDugumleri.length || aksD.length !== AYAR.aksDugumleri.length || !ipD) console.error('asansor: eksik düğüm');
    ipM = new T.Mesh(new T.BufferGeometry(), M(ipD.veri.renk, { roughness: 0.8 })); ipM.castShadow = true; ipM.userData.br = 1; ipM.raycast = () => {}; sahne.add(ipM);
    r3.sahne.add(sahne);
  }
  function ipCiz(y) {                                              // cizim/asansor.py kabin_poz ile aynı eğri
    const a = AYAR, tur = turu(y), [cx, cy] = a.aks, r = a.ipYaricap, n = Math.floor(tur * 24), z1 = a.ipZ + a.ipAdim * tur, p = [];
    for (let i = 0; i <= n; i++) { const u = 1 - i / n, t = 2 * Math.PI * tur * u; p.push(new T.Vector3(cx + r * Math.cos(t), cy + r * Math.sin(t), z1 - a.ipAdim * tur * u)); }
    const py = y + a.kizak, q = a.pimYaricap;
    for (const f of [0.66, 0.33]) p.push(new T.Vector3(cx + q, py + (cy - py) * f, z1 + (a.pimZ - z1) * (1 - f)));
    for (let k = 0; k < 17; k++) { const t = -k * Math.PI / 8; p.push(new T.Vector3(cx + q * Math.cos(t), py + q * Math.sin(t), a.pimZ + 0.12 * t)); }
    ipM.geometry.dispose(); ipM.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(p, false, 'centripetal'), p.length * 3, (ipD.veri.cap_mm || 1) / 2, 6, false);
  }
  function kabinPoz(y) {                                           // y = kat1Y iken bütün düğümler tam taban konumunda
    const dy = y - AYAR.kat1Y;
    kabinD.forEach((d) => { d.nesne.position.copy(d.taban); d.nesne.position.y += dy; });
    const q = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), 2 * Math.PI * (turu(y) - AYAR.ipTur0));
    aksD.forEach((d) => { d.nesne.quaternion.copy(q).multiply(d.tabanQ); });   // sararken üstten sola (önden bakınca saat yönünün tersi)
    yolcu.position.set(0, y + 5.2, 98);
    if (ipY === null || Math.abs(ipY - y) > 0.02) { ipCiz(y); ipY = y; }
    const uz = olc(y) * 10, r = Math.tan(AYAR.sensorKoniDerece / 2 * rad) * uz, c = D.hedef ? 0x2d62b5 : 0x3aa655;
    koni.scale.set(r, uz, r); cizgi.scale.set(1, uz, 1); nokta.position.set(AYAR.sensorGoz[0], AYAR.sensorGoz[1] + uz, AYAR.sensorGoz[2]);
    [koni, cizgi, nokta].forEach((o) => o.material.color.setHex(c));
    const v = new T.Vector3(-34, AYAR.sensorGoz[1] + uz / 2, 118).project(r3.kamera), w = r3.tuval.clientWidth, h = r3.tuval.clientHeight;
    olcuEl.style.left = (v.x + 1) / 2 * w + 'px'; olcuEl.style.top = (1 - v.y) / 2 * h + 'px'; olcuEl.textContent = (D.cm === null ? olc(y) : D.cm).toFixed(1).replace('.', ',') + ' cm';
  }

  // ------------------------------------------------------------------ arayüz
  function kutuYer() {                                             // kutu yazı alanının altında durur: 3B sahneyi hiç örtmez (bilgisayar, telefon, yan çevrilmiş telefon)
    const p = document.getElementById('panel'); if (!p || kutu.hidden) return;
    const q = p.getBoundingClientRect(), s = kutu.style;
    s.position = 'fixed'; s.zIndex = '30'; s.right = 'auto'; s.left = q.left + 8 + 'px'; s.width = q.width - 16 + 'px'; s.bottom = innerHeight - q.bottom + 8 + 'px'; s.maxHeight = q.height - 16 + 'px';
  }
  window.addEventListener('resize', () => { if (aktif) kutuYer(); });
  function kutuKur() {
    kutu = document.createElement('section'); kutu.id = 'as-kutu'; kutu.setAttribute('aria-label', 'Kata çağır'); kutu.hidden = true;
    kutu.innerHTML =
      '<div class="as-ust"><h2>Kata çağır</h2><button type="button" class="as-kapat" id="as-kapat">Bitir</button></div>' +
      '<p class="as-ipucu">Bir kat düğmesine bas. Motor ipi sarar, sensör kabinin yüksekliğini ölçer.</p>' +
      '<div class="as-dugmeler"><button type="button" class="as-b as-kat" data-kat="1" id="as-kat1">1. kat</button><button type="button" class="as-b as-kat" data-kat="2" id="as-kat2">2. kat</button></div>' +
      '<div class="as-okuma"><span class="as-ad">Mesafe</span><span class="as-cubuk"><i id="as-mesafe-c"></i><u id="as-i1"></u><u id="as-i2"></u></span><b id="as-mesafe-d">—</b></div>' +
      '<div class="as-okuma"><span class="as-ad">İp</span><span class="as-cubuk"><i id="as-ip-c"></i></span><b id="as-ip-d">—</b></div>' +
      '<p class="as-karar" id="as-karar" role="status" aria-live="polite" data-k="asagida">1. katta</p>' +
      '<p class="as-pay">Karar: mesafe <code>' + String(AYAR.esik2Cm).replace('.', ',') + ' cm</code> olunca 2. katta, <code>' + String(AYAR.esik1Cm).replace('.', ',') + ' cm</code> olunca 1. katta durur.</p>' +
      '<details class="as-kod"><summary>Arduino kodu</summary><pre id="as-kod"></pre><p class="as-pay">İki kat değeri çizimden alındı. Kendi asansöründe ölçüp koda yazmalısın.</p></details>';
    sahneEl.appendChild(kutu);
    kutu.querySelector('#as-kod').textContent = KOD;
    ['as-mesafe-c', 'as-mesafe-d', 'as-ip-c', 'as-ip-d', 'as-karar', 'as-i1', 'as-i2', 'as-kat1', 'as-kat2'].forEach((k) => { el[k] = kutu.querySelector('#' + k); });
    el['as-i1'].style.left = AYAR.esik1Cm / 12 * 100 + '%'; el['as-i2'].style.left = AYAR.esik2Cm / 12 * 100 + '%';
    kutu.querySelector('#as-kapat').addEventListener('click', bitir);
    el['as-kat1'].addEventListener('click', () => cagir(1)); el['as-kat2'].addEventListener('click', () => cagir(2));
    olcuEl = document.createElement('div'); olcuEl.className = 'as-olcu'; olcuEl.id = 'as-olcu'; olcuEl.hidden = true; olcuEl.setAttribute('aria-hidden', 'true'); sahneEl.appendChild(olcuEl);
  }
  function cagir(k) { if (!aktif || D.hedef) return; D.hedef = k; D.bas = D.ms; D.sonOku = -1e9; }
  function kare(z) {
    raf = 0; if (!aktif) return;
    const dt = sonZ ? Math.min(AYAR.dtTavan, (z - sonZ) / 1000) : 1 / 60; sonZ = z; D.ms += dt * 1000;
    if (D.hedef) {
      if (D.ms - D.sonOku >= AYAR.okumaMs) {                       // Arduino döngüsü: oku, karar ver
        D.cm = olc(D.y); D.sonOku = D.ms;
        if ((D.hedef === 2 && D.cm >= AYAR.esik2Cm) || (D.hedef === 1 && D.cm <= AYAR.esik1Cm) || D.ms - D.bas >= AYAR.sureMs) D.hedef = 0;
      }
      if (D.hedef) D.y = kis(D.y + (D.hedef === 2 ? 1 : -1) * AYAR.kabinHizMmSn * dt, AYAR.kat1Y, AYAR.kat2Y);
    } else D.cm = olc(D.y);
    kabinPoz(D.y); guncelle(); ic.iste(); raf = requestAnimationFrame(kare);
  }
  function guncelle() {
    const orta = (AYAR.kat1Y + AYAR.kat2Y) / 2, yaz = D.hedef === 2 ? 'Yukarı çıkıyor' : D.hedef === 1 ? 'Aşağı iniyor' : D.y > orta ? '2. katta' : '1. katta';
    el['as-mesafe-d'].textContent = D.cm.toFixed(1).replace('.', ',') + ' cm'; el['as-mesafe-c'].style.width = kis(D.cm / 12 * 100, 0, 100).toFixed(1) + '%';
    el['as-ip-d'].textContent = turu(D.y).toFixed(1).replace('.', ',') + ' tur'; el['as-ip-c'].style.width = (turu(D.y) / 6 * 100).toFixed(1) + '%';
    if (el['as-karar'].textContent !== yaz) { el['as-karar'].textContent = yaz; el['as-karar'].dataset.k = D.hedef ? 'gidiyor' : 'asagida'; }
    el['as-kat1'].disabled = !!D.hedef; el['as-kat2'].disabled = !!D.hedef; kutu.dataset.y = D.y.toFixed(1); kutu.dataset.hedef = String(D.hedef);
  }

  // ------------------------------------------------------------------ gölge, başla, bitir
  function golge(ac) {
    const rn = r3.renderer, s = saklanan;
    if (ac) {
      s.gh = rn.shadowMap.enabled; s.gt = rn.shadowMap.type; rn.shadowMap.enabled = true; rn.shadowMap.type = T.PCFShadowMap;
      let isik = null; r3.sahne.traverse((o) => { if (o.isDirectionalLight && !isik) isik = o; });
      if (isik) {
        s.isik = { o: isik, p: isik.position.clone(), g: isik.castShadow }; const yon = isik.position.clone().normalize(), m = new T.Vector3(30, 60, 0);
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
    aktif = true; sonZ = 0; ipY = null; D.y = AYAR.kat1Y; D.hedef = 0; D.ms = 0; D.cm = null;
    sahne.visible = true; ipD.nesne.visible = false; olcuEl.hidden = false;
    saklanan = { p: r3.kamera.position.clone(), h: r3.kontrol.target.clone(), sinir: r3.sinir, golgeler: r3.golgeler.map((g) => g.visible) };
    r3.golgeler.forEach((g) => { g.visible = false; }); r3.sinir = new T.Box3(new T.Vector3(-160, -5, -280), new T.Vector3(240, 240, 190)); r3.kamGecis = null; golge(true);
    const k = AYAR.kamera, h = new T.Vector3().fromArray(k.hedef), v = new T.Vector3().fromArray(k.konum).sub(h), oran = r3.tuval.clientWidth / Math.max(1, r3.tuval.clientHeight);
    if (oran < 1) { v.multiplyScalar(1.45); h.y = 40; }           // dar ekran: kutu altta, kule üstte kalsın
    r3.kamera.position.copy(h).add(v); r3.kontrol.target.copy(h); r3.kontrol.update();
    kutu.hidden = false; dugme.hidden = true; kutuYer(); document.documentElement.dataset.gecir = '1';
    kabinPoz(D.y); D.cm = olc(D.y); guncelle(); ic.iste(); raf = requestAnimationFrame(kare);
  }
  function bitir() {
    if (!aktif) return;
    aktif = false; if (raf) cancelAnimationFrame(raf); raf = 0; D.hedef = 0;
    kabinPoz(AYAR.kat1Y); sahne.visible = false; ipD.nesne.visible = true; olcuEl.hidden = true;
    golge(false); r3.golgeler.forEach((g, i) => { g.visible = saklanan.golgeler[i]; }); r3.sinir = saklanan.sinir;
    r3.kamera.position.copy(saklanan.p); r3.kontrol.target.copy(saklanan.h); r3.kontrol.update();
    kutu.hidden = true; delete document.documentElement.dataset.gecir; ekranDugmesi(); ic.iste();
  }
  function ekranDugmesi() { dugme.hidden = aktif || S.ekran() !== 'bitti'; }
  function baslat() {
    sahneEl = document.getElementById('sahne'); if (!sahneEl) return;
    kutuKur();
    dugme = document.createElement('button'); dugme.type = 'button'; dugme.id = 'as-dugme'; dugme.className = 'as-dugme'; dugme.hidden = true;
    dugme.innerHTML = '<span aria-hidden="true">&#9654;</span> Kata çağır'; dugme.addEventListener('click', basla); sahneEl.appendChild(dugme);
    S.olay.on('ekran', (v) => { if (aktif && v && v.kimlik !== 'bitti') bitir(); ekranDugmesi(); });
    S.olay.on('hazir', ekranDugmesi); ekranDugmesi();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', baslat); else baslat();
})();
