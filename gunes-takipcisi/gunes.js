/* Güneşi gezdir (D-gunes, 2026-12-14; TASLAK). Montaj sitesinin (yelsite-1 yamalı) üstüne eklenir; ağ isteği yok.
 *
 * Bitti ekranında "Güneşi gezdir" düğmesi çıkar. Düğmeye basınca 3B sahnede sürüklenebilir bir güneş belirir.
 * İki ışık sensörünün (LDR) okuması TEMSİLİ hesaplanır: ışık yandan gelince gölge çubuğu bir LDR'yi karartır.
 * Karar kart kodundaki mantıkla aynı: if (sol > sag + pay) sola; else if (sag > sol + pay) sağa; else dur.
 * Dönen kısım (kule, panel, motor ...) dikey eksen çevresinde yavaşça döner; durdurucuların izin verdiği
 * aralıkta (gunes-rapor.json donme.izinli_teta: -169 ... -11; model -150'de kuruldu) kalır.
 *
 * site.js'e YELSITE.ic() ile (tek, küçük yama) üç.js nesneleri açılır; rotor döndürme motorun kendi rotorPozUygula'sıdır.
 * Kurallar: global ad yok, localStorage yok, ağ yok. */
(function () {
  'use strict';
  const S = window.YELSITE;
  if (!S || !S.olay || typeof S.ic !== 'function') return;

  // ---- sabitler (s çerçevesi: X_s panelin baktığı yön; kurulum duruşu TETA0 = -150°)
  const TETA0 = -150;                       // derece: model bu duruşta kuruldu (rotor açısı 0)
  const TETA_AZ = -169, TETA_COK = -11;     // durdurucuların izin verdiği aralık (gunes-rapor.json)
  const A_AZ = (TETA_AZ - TETA0) * Math.PI / 180, A_COK = (TETA_COK - TETA0) * Math.PI / 180;
  const A_BAS = (-90 - TETA0) * Math.PI / 180;   // başlangıç: aralığın ortası (-90°)
  const EKSEN = { x: 0, z: 80 };            // dönme ekseninin tabandaki yeri
  const GUNES_Y = 170;                      // güneşin yüksekliği (mm)
  const R_AZ = 200, R_COK = 380, R_BAS = 300;
  const PAY = 200;                          // karar payı (kodla aynı)
  const HIZ = 16 * Math.PI / 180;           // rad/sn: görsel dönme hızı (gerçek motor çok daha yavaş)
  const DONER_KABLOLAR = ['kablo_motor_0', 'kablo_motor_1', 'kablo_motor_ldr_sol_3v3', 'kablo_motor_ldr_sol_sinyal',
    'kablo_motor_ldr_sag_3v3', 'kablo_motor_ldr_sag_sinyal'];
  const KOD = [
    '#include <Deneyap_CiftKanalliMotorSurucu.h>',
    '',
    'DualMotorDriver MotorSurucu;       // M20 motor sürücü (I2C adresi 0x16)',
    '',
    'const int pay = 200;   // iki okuma arasında en az bu kadar fark yoksa dur',
    'const int hiz = 20;    // motor hızı (%); 20\'yi geçme',
    '',
    'void setup() {',
    '  Serial.begin(115200);',
    '  analogReadResolution(12);          // okuma 0-4095 arası',
    '  while (!MotorSurucu.begin(0x16)) {  // bağlanamazsa her saniye yaz ve yeniden dene',
    '    Serial.println("Motor surucuye I2C baglantisi basarisiz");',
    '    delay(1000);',
    '  }',
    '}',
    '',
    'void loop() {',
    '  int sol = analogRead(A0);          // sol LDR',
    '  int sag = analogRead(A1);          // sağ LDR',
    '',
    '  if (sol > sag + pay) {',
    '    MotorSurucu.MotorDrive(MOTOR1, hiz, 0);   // motoru sola çevir',
    '  } else if (sag > sol + pay) {',
    '    MotorSurucu.MotorDrive(MOTOR1, hiz, 1);   // motoru sağa çevir',
    '  } else {',
    '    MotorSurucu.MotorDrive(MOTOR1, 0, 1);     // dur',
    '  }',
    '',
    '  Serial.print(sol);',
    '  Serial.print("  ");',
    '  Serial.println(sag);',
    '  delay(20);',
    '}',
    '',
    '// Yön 0 ve 1 gerçek parçada ters çıkarsa AO\'daki iki jumper\'ın yerini değiştir.',
    '// Bu kod gerçek parçayla denenmedi (TASLAK).',
  ].join('\n');

  let ic = null, T = null, r3 = null;
  let aktif = false, kutu = null, dugme = null, sahneEl = null;
  let gunes = null, vurusKure = null, cizgi = null;
  let a = A_BAS, sonZ = 0, surukle = false, raf = 0;
  let saklananKamera = null, gizlenen = [];
  const el = {};

  const kis = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  const yumusak = (x) => { const t = kis(x, 0, 1); return t * t * (3 - 2 * t); };

  // ------------------------------------------------------------------ sensör modeli (temsili)
  function olc(px, pz) {
    const t = (TETA0 + a * 180 / Math.PI) * Math.PI / 180;
    const nx = Math.cos(t), nz = -Math.sin(t);          // panelin baktığı yön (yatay)
    const rx = Math.sin(t), rz = Math.cos(t);           // panelin sağı (arkasında durup ışığa bakana göre)
    let lx = px - EKSEN.x, lz = pz - EKSEN.z;
    const u = Math.hypot(lx, lz) || 1; lx /= u; lz /= u;
    const c = nx * lx + nz * lz, s = rx * lx + rz * lz;
    const faz = Math.atan2(s, c);                       // + : güneş panelin sağında
    const aci = Math.abs(faz) * 180 / Math.PI;
    const guc = 3700 * Math.max(0, c);
    const golge = (d) => yumusak((d - 2) / 33);         // gölge çubuğu: 2° ... 35° arası yavaş yavaş artar
    const solG = faz > 0 ? golge(aci) : 0, sagG = faz < 0 ? golge(aci) : 0;
    const sol = Math.round(Math.min(4095, 350 + guc * (1 - 0.8 * solG)));
    const sag = Math.round(Math.min(4095, 350 + guc * (1 - 0.8 * sagG)));
    return { sol, sag, faz: faz * 180 / Math.PI, arkada: c <= 0 };
  }
  function karar(o) {
    if (o.sol > o.sag + PAY) return 'sola';
    if (o.sag > o.sol + PAY) return 'saga';
    return 'dur';
  }

  // ------------------------------------------------------------------ arayüz
  function kutuKur() {
    kutu = document.createElement('section');
    kutu.id = 'gz-kutu';
    kutu.setAttribute('aria-label', 'Güneşi gezdir');
    kutu.hidden = true;
    kutu.innerHTML =
      '<div class="gz-ust"><h2>Güneşi gezdir</h2><button type="button" class="gz-kapat" id="gz-kapat">Bitir</button></div>' +
      '<p class="gz-ipucu">Sarı güneşi sürükle. Panel, iki sensörün okumasına bakıp ışığa döner.</p>' +
      '<div class="gz-okuma"><span class="gz-ad">Sol LDR (A0)</span><span class="gz-cubuk"><i id="gz-sol-c"></i></span><b id="gz-sol-d">0</b></div>' +
      '<div class="gz-okuma"><span class="gz-ad">Sağ LDR (A1)</span><span class="gz-cubuk"><i id="gz-sag-c"></i></span><b id="gz-sag-d">0</b></div>' +
      '<p class="gz-karar" id="gz-karar" role="status" aria-live="polite">dur</p>' +
      '<p class="gz-not" id="gz-not"></p>' +
      '<p class="gz-pay">Karar: <code>if (sol &gt; sag + pay)</code> sola, <code>else if (sag &gt; sol + pay)</code> sağa, yoksa dur. pay = ' + PAY + '.</p>' +
      '<details class="gz-kod"><summary>Arduino kodu</summary><pre id="gz-kod"></pre>' +
      '<p class="gz-pay">Sol ve sağ: panelin arkasında durup ışığa bakan birinin soluna ve sağına göre.</p></details>';
    sahneEl.appendChild(kutu);
    kutu.querySelector('#gz-kod').textContent = KOD;
    ['gz-sol-c', 'gz-sag-c', 'gz-sol-d', 'gz-sag-d', 'gz-karar', 'gz-not'].forEach((k) => { el[k] = kutu.querySelector('#' + k); });
    kutu.querySelector('#gz-kapat').addEventListener('click', bitir);
  }
  function dugmeKur() {
    dugme = document.createElement('button');
    dugme.type = 'button';
    dugme.id = 'gz-dugme';
    dugme.className = 'gz-dugme';
    dugme.hidden = true;
    dugme.innerHTML = '<span aria-hidden="true">&#9728;</span> Güneşi gezdir';
    dugme.addEventListener('click', basla);
    sahneEl.appendChild(dugme);
  }

  // ------------------------------------------------------------------ üç.js nesneleri
  function gunesKur() {
    gunes = new T.Group();
    gunes.name = 'gunes_gezdir';
    const m = new T.MeshBasicMaterial({ color: 0xffc400, toneMapped: false });
    const kure = new T.Mesh(new T.SphereGeometry(20, 28, 20), m);
    gunes.add(kure);
    const hale = new T.Mesh(new T.SphereGeometry(30, 20, 14), new T.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.28, depthWrite: false, toneMapped: false }));
    gunes.add(hale);
    const isinMalz = new T.MeshBasicMaterial({ color: 0xffb300, toneMapped: false });
    for (let i = 0; i < 8; i++) {
      const isin = new T.Mesh(new T.BoxGeometry(14, 3, 3), isinMalz);
      const ang = i * Math.PI / 4;
      isin.position.set(Math.cos(ang) * 42, Math.sin(ang) * 42, 0);
      isin.rotation.z = ang;
      gunes.add(isin);
    }
    gunes.userData.yuz = true;
    // sürükleme için büyük görünmez vuruş küresi
    vurusKure = new T.Mesh(new T.SphereGeometry(55, 12, 8), new T.MeshBasicMaterial({ visible: false }));
    gunes.add(vurusKure);
    r3.sahne.add(gunes);
    // güneşten panele ince ışık çizgisi
    const g = new T.BufferGeometry().setFromPoints([new T.Vector3(), new T.Vector3(0, 0, 1)]);
    cizgi = new T.Line(g, new T.LineBasicMaterial({ color: 0xffb300, transparent: true, opacity: 0.8, toneMapped: false }));
    cizgi.frustumCulled = false;
    r3.sahne.add(cizgi);
  }
  function gunesYerlestir(x, z) {
    gunes.position.set(x, GUNES_Y, z);
    // her zaman kameraya baksın (ışınlar düz görünsün)
    gunes.quaternion.copy(r3.kamera.quaternion);
    const p = cizgi.geometry.attributes.position;
    p.setXYZ(0, x, GUNES_Y, z);
    p.setXYZ(1, EKSEN.x, GUNES_Y - 40, EKSEN.z);
    p.needsUpdate = true;
  }
  function pinyonDuzelt() {
    // 8 dişli sabit 40 dişlinin çevresinde yürür: taşıyıcıya göre -5 katı kendi ekseninde döner (40 / 8)
    const d = r3.adla.get('pinyon_don');
    if (!d || !d.nesne) return;
    const q = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), -5 * a);
    d.nesne.quaternion.premultiply(q);
  }
  function poz() {
    ic.rotor.aci = a;
    ic.rotorPozUygula();
    pinyonDuzelt();
  }

  // ------------------------------------------------------------------ sürükleme
  const ray = () => (ray.r = ray.r || new T.Raycaster());
  const _p = () => (_p.v = _p.v || new T.Vector3());
  function isaretci(ev) {
    const c = r3.tuval.getBoundingClientRect();
    return new T.Vector2(((ev.clientX - c.left) / c.width) * 2 - 1, -((ev.clientY - c.top) / c.height) * 2 + 1);
  }
  function indi(ev) {
    if (!aktif || ev.button > 0) return;
    const R = ray();
    R.setFromCamera(isaretci(ev), r3.kamera);
    if (R.intersectObject(vurusKure, false).length) {
      surukle = true;
      r3.kontrol.enabled = false;
      r3.tuval.setPointerCapture && r3.tuval.setPointerCapture(ev.pointerId);
      r3.tuval.style.cursor = 'grabbing';
      ev.preventDefault();
      ev.stopPropagation();
    }
  }
  function tasi(ev) {
    if (!aktif) return;
    if (!surukle) {
      const R = ray();
      R.setFromCamera(isaretci(ev), r3.kamera);
      r3.tuval.style.cursor = R.intersectObject(vurusKure, false).length ? 'grab' : '';
      return;
    }
    const R = ray();
    R.setFromCamera(isaretci(ev), r3.kamera);
    const d = R.ray.direction, o = R.ray.origin;
    if (Math.abs(d.y) < 1e-4) return;
    const k = (GUNES_Y - o.y) / d.y;
    if (k <= 0) return;
    let x = o.x + d.x * k - EKSEN.x, z = o.z + d.z * k - EKSEN.z;
    const u = Math.hypot(x, z) || 1, r = kis(u, R_AZ, R_COK);
    x = x / u * r; z = z / u * r;
    gunesYerlestir(EKSEN.x + x, EKSEN.z + z);
    ev.stopPropagation();
    ic.iste();
  }
  function kalkti(ev) {
    if (!surukle) return;
    surukle = false;
    r3.kontrol.enabled = true;
    r3.tuval.style.cursor = '';
    try { r3.tuval.releasePointerCapture(ev.pointerId); } catch (e) { /* yoksay */ }
  }

  // ------------------------------------------------------------------ döngü
  function kare(z) {
    raf = 0;
    if (!aktif) return;
    const dt = sonZ ? Math.min(0.1, (z - sonZ) / 1000) : 1 / 60;
    sonZ = z;
    const o = olc(gunes.position.x, gunes.position.z);
    const k = karar(o);
    let not = '';
    if (k === 'sola') a += HIZ * dt;       // + açı = panelin soluna (t artar)
    else if (k === 'saga') a -= HIZ * dt;
    let dayandi = false;
    if (a > A_COK) { a = A_COK; dayandi = k === 'sola'; }
    if (a < A_AZ) { a = A_AZ; dayandi = k === 'saga'; }
    poz();
    gunesYerlestir(gunes.position.x, gunes.position.z);
    if (dayandi) not = 'Panel durdurucuya dayandı: bu yöne daha fazla dönemez.';
    else if (o.arkada) not = 'Güneş panelin arkasında: iki sensör de karanlık, panel dönmez.';
    guncelle(o, k, not);
    ic.iste();
    raf = requestAnimationFrame(kare);
  }
  function guncelle(o, k, not) {
    el['gz-sol-c'].style.width = (o.sol / 4095 * 100).toFixed(1) + '%';
    el['gz-sag-c'].style.width = (o.sag / 4095 * 100).toFixed(1) + '%';
    el['gz-sol-d'].textContent = String(o.sol);
    el['gz-sag-d'].textContent = String(o.sag);
    el['gz-karar'].textContent = k === 'sola' ? '◀ sola' : k === 'saga' ? 'sağa ▶' : 'dur';
    el['gz-karar'].dataset.k = k;
    el['gz-not'].textContent = not;
  }

  // ------------------------------------------------------------------ başla / bitir
  function basla() {
    if (aktif) return;
    ic = S.ic();
    T = ic.T; r3 = ic.r3;
    if (!r3 || !r3.rotorDugumleri || !r3.rotorDugumleri.length) return;
    aktif = true;
    a = A_BAS;
    sonZ = 0;
    // dönen kablolar bu görünümde çizilmez (uçları dönen parçalarda; ara yolları sabit)
    gizlenen = [];
    DONER_KABLOLAR.forEach((ad) => { const d = r3.adla.get(ad); if (d && d.mesh && d.mesh.visible) { d.mesh.visible = false; gizlenen.push(d.mesh); } });
    if (!gunes) gunesKur();
    gunes.visible = true; cizgi.visible = true;
    const faz = 40 * Math.PI / 180;                       // başlangıçta güneş panelin biraz sağında
    const t0 = -90 * Math.PI / 180, nx = Math.cos(t0), nz = -Math.sin(t0), rx = Math.sin(t0), rz = Math.cos(t0);
    gunesYerlestir(EKSEN.x + R_BAS * (Math.cos(faz) * nx + Math.sin(faz) * rx), EKSEN.z + R_BAS * (Math.cos(faz) * nz + Math.sin(faz) * rz));
    // kamera: bütün düzenek + güneş görünsün
    saklananKamera = { p: r3.kamera.position.clone(), h: r3.kontrol.target.clone() };
    r3.kamGecis = null;
    r3.kamera.position.set(470, 500, 860);
    r3.kontrol.target.set(-60, 40, 190);
    r3.kontrol.update();
    kutu.hidden = false;
    dugme.hidden = true;
    document.documentElement.dataset.gezdir = '1';
    r3.tuval.addEventListener('pointerdown', indi, true);
    r3.tuval.addEventListener('pointermove', tasi, true);
    r3.tuval.addEventListener('pointerup', kalkti, true);
    r3.tuval.addEventListener('pointercancel', kalkti, true);
    poz();
    ic.iste();
    raf = requestAnimationFrame(kare);
  }
  function bitir() {
    if (!aktif) return;
    aktif = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    surukle = false;
    r3.kontrol.enabled = true;
    r3.tuval.removeEventListener('pointerdown', indi, true);
    r3.tuval.removeEventListener('pointermove', tasi, true);
    r3.tuval.removeEventListener('pointerup', kalkti, true);
    r3.tuval.removeEventListener('pointercancel', kalkti, true);
    r3.tuval.style.cursor = '';
    ic.rotor.aci = 0;
    ic.rotorPozUygula();
    const d = r3.adla.get('pinyon_don');
    if (d && d.nesne) d.nesne.quaternion.copy(d.tabanQ);
    gizlenen.forEach((m) => { m.visible = true; });
    gizlenen = [];
    if (gunes) gunes.visible = false;
    if (cizgi) cizgi.visible = false;
    if (saklananKamera) { r3.kamera.position.copy(saklananKamera.p); r3.kontrol.target.copy(saklananKamera.h); r3.kontrol.update(); }
    kutu.hidden = true;
    delete document.documentElement.dataset.gezdir;
    ekranDugmesi();
    ic.iste();
  }
  function ekranDugmesi() {
    const k = S.ekran();
    dugme.hidden = aktif || k !== 'bitti';
  }

  function baslat() {
    sahneEl = document.getElementById('sahne');
    if (!sahneEl) return;
    kutuKur();
    dugmeKur();
    S.olay.on('ekran', (v) => {
      if (aktif && v && v.kimlik !== 'bitti') bitir();
      ekranDugmesi();
    });
    S.olay.on('hazir', ekranDugmesi);
    ekranDugmesi();
    // doğrudan açma (sınama ve paylaşım): adreste #gezdir varsa Bitti'den başlat
    window.addEventListener('hashchange', () => { if (location.hash === '#gezdir') { S.ekranGoster('bitti'); setTimeout(basla, 300); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', baslat); else baslat();
})();
