/* Aracı geçir (Otomatik Bariyer, 2026-12-23, v3): gerçek LEGO modeli + HC-SR04. Ağ isteği yok, localStorage yok, global ad yalnız BARIYER_AYAR.
 * Bitti ekranında "Aracı geçir" düğmesi çıkar. Araç gerçek sentez-8 modeli (model/arac-gom.js, gzip+base64 GLB).
 * Sensör kulenin ön yüzünde, yola DİK bakar. Kol, sabit 40 dişlinin çevresinde yürüyen 8 dişliyle kalkar; motor kablosu kolla birlikte kıvrılır.
 * Karar Arduino kodundaki mantıkla AYNI:
 *   cm < ESIK_CM ve kol aşağıdaysa kol kalkar; kol açıkken araç görünüyorsa sayaç sıfırlanır; görünmezse BEKLE_MS sonra kol iner;
 *   inerken araç belirirse kol yarıda durur, geçen süre kadar geri kalkar.
 * Ölçüler çizimden: cizim/bariyer.py (PIV, SENSOR_M, alt/üst dayanak açısı, KABLO_SABIT). Birim mm, +Y yukarı, yol +X yönünde. */
(function () {
  'use strict';
  const S = window.YELSITE;
  if (!S || !S.olay || typeof S.ic !== 'function') return;

  // ---- TEK YAPILANDIRMA NESNESİ (bariyer yer tutucu ölçüleri; gerçek model gelince burası güncellenir)
  const AYAR = Object.assign({
    kolDugumleri: ['kol_a1', 'kol_a2', 'kol_a3', 'kol_b1', 'kol_b2', 'pim_kol2', 'pim_kol4', 'pim_kol6', 'pim_kol8', 'pim_kol10', 'pim_kol12', 'pim_kol14', 'pim_kol16',
      'pim_kol19', 'pim_kol21', 'motor', 'pim_motor2', 'pim_motor4', 'pinyon_aks', 'pinyon'],   // kolla birlikte dönenler
    pinyonDugumleri: ['pinyon', 'pinyon_aks'], disliOran: 5,   // 40 / 8: pinyon kola göre 5 kat döner
    kolMerkez: [0, 100, 80],        // kol mili (mm)
    kolEksen: [1, 0, 0],            // dönme ekseni
    kolYon: -1,                     // +açı (kalkma) için eksen çevresindeki işaret
    kolAcikDerece: 97.45,           // iki dayanak arası (çizim raporu: 1,9 .. -95,55)
    kolX: -4, kolKalinlik: 16,      // kolun yoldaki yeri: araç bu x'ten kol kapalıyken geçemez
    kolEngelDerece: 60,             // kol bu açının altındaysa araç kolun önünde durur
    durBosluk: 12,                  // araç burnu kolun yüzünden bu kadar önce durur (DUR çizgisi bu aralıkta)
    kabloCikis: [20.71, 109.17, 44.73], kabloYer: [44, 6, 32], kabloSis: [9.6, 19.5],   // motor kablosunun çıkışı, masaya indiği yer, kavis payı
    aracDugum: null,                // null: araç GLB'den kurulur; model aracı içerirse düğüm adı
    sensorDugum: 'sensor',          // modeldeki sensör düğümü (yalnız bilgi; ışın aşağıdaki noktadan çıkar)
    sensorIsinNokta: [-40, 52, 125.3], // HC-SR04'ün iki gözünün ortası
    sensorIsinYon: [0, 0, 1],       // ışın yönü (yatay düzlemde): yola dik
    sensorKoniDerece: 30,           // HC-SR04 etkili tam açısı (veri sayfası)
    sensorMenzilMm: 270,            // ekranda gösterilen en uzak okuma
    aracBoy: [160, 105, 168],       // x (uzunluk), y (yükseklik), z (genişlik) mm: araç yüklenince model ölçüsüyle değişir
    aracMerkezZ: 212, aracTabanY: -3.2, // yol ekseni (çizimdeki yer) ve yol yüzeyi (masa y = 0, kaldırım kenarı 3,2 mm yüksek)
    aracGovdePay: 44,               // sensör yüksekliğinde aracın yanı tekerlerden bu kadar içeride (çizim raporu: 47-55 mm okuma)
    yolX: [-640, 384], yolZ: [24, 216], sahneKay: [-58, 92],   // süs sahnesi kendi yerelinde; dünyaya kayması (x, z)
    aracBaslangicX: -400, aracBitisX: 212,   // aracın MERKEZİ için
    aracHizMmSn: 100,               // görsel hız (gerçek araba farklıdır)
    mmCm: 10,                       // 10 mm = 1 cm
    esikCm: 15, kalkmaMs: 800, beklemeMs: 2000,
    tekerYaricap: 22.24, tekerDugumleri: ['teker-sag', 'teker-sol', 'aks-sag', 'aks-sol'],
    kamera: { konum: [-330, 620, 1180], hedef: [-130, 40, 190] },
    dtTavan: 0.1,                   // bir karede en çok bu kadar sn ilerler (yavaş cihazda benzetim yavaşlar, sıçramaz)
    takipYakin: 0.8,               // "Takip et": kamera uzaklığı bu çarpanla kısalır
  }, window.BARIYER_AYAR || {});
  window.BARIYER_AYAR = AYAR;

  const KOD = [
    '#include <Deneyap_CiftKanalliMotorSurucu.h>   // M20 motor sürücü kütüphanesi',
    '',
    'DualMotorDriver MotorSurucu;    // M20 (I2C adresi 0x16)',
    '',
    'const int   TRIG = D9;          // sensöre "ses gönder" der',
    'const int   ECHO = D10;         // sesin dönüşü buradan gelir (1k + 2k dirençten geçerek)',
    '',
    'const float ESIK_CM   = ' + AYAR.esikCm + ';     // araç bundan yakınsa kol kalkar',
    'const int   KALKMA_MS = ' + AYAR.kalkmaMs + ';    // kolun kalkma süresi (gerçek parçada ayarla)',
    'const int   BEKLE_MS  = ' + AYAR.beklemeMs + ';   // araç gidince kol bu kadar bekler',
    'const int   HIZ       = 20;     // motor hızı (%): düşük tut, kol dayanağa yavaşça yaslansın',
    '',
    'bool kolAcik = false;           // kol şu an yukarıda mı?',
    'unsigned long sonGorulme = 0;   // aracı en son ne zaman gördük?',
    '',
    'float oku() {                   // araç kaç santimetre uzakta?',
    '  digitalWrite(TRIG, LOW);',
    '  delayMicroseconds(3);',
    '  digitalWrite(TRIG, HIGH);     // kısa bir ses gönder',
    '  delayMicroseconds(10);',
    '  digitalWrite(TRIG, LOW);',
    '  long sure = pulseIn(ECHO, HIGH, 25000);   // ses kaç mikrosaniyede döndü?',
    '  if (sure == 0) return 999;    // ses dönmedi: önü boş',
    '  return sure * 0.0343 / 2;     // ses 1 mikrosaniyede 0,0343 cm gider; gidip geldiği için ikiye böl',
    '}',
    '',
    'void kolKaldir(int ms) {        // kolu ms kadar yukarı çevir',
    '  MotorSurucu.MotorDrive(MOTOR1, HIZ, 0);',
    '  delay(ms);                    // dayanağa yaslanana kadar bekle',
    '  MotorSurucu.MotorDrive(MOTOR1, 0, 1);       // dur',
    '}',
    '',
    'bool kolIndir() {               // true: kol indi, false: araç göründü, kol geri kalktı',
    '  unsigned long bas = millis();',
    '  MotorSurucu.MotorDrive(MOTOR1, HIZ, 1);     // aşağı çevir',
    '  while (millis() - bas < KALKMA_MS) {',
    '    if (oku() < ESIK_CM) {                    // inerken araç göründü: ARACIN ÜSTÜNE İNME',
    '      unsigned long inen = millis() - bas;',
    '      kolKaldir(inen);                        // indiği süre kadar geri kaldır',
    '      return false;',
    '    }',
    '    delay(40);                                // iki ses arasında biraz bekle',
    '  }',
    '  MotorSurucu.MotorDrive(MOTOR1, 0, 1);       // dur',
    '  return true;',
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
    '}',
    '',
    'void loop() {',
    '  float cm = oku();',
    '  Serial.println(cm);',
    '',
    '  if (!kolAcik && cm < ESIK_CM) {             // araç yaklaştı, kol aşağıda',
    '    kolKaldir(KALKMA_MS);',
    '    kolAcik = true;',
    '    sonGorulme = millis();',
    '  }',
    '  else if (kolAcik) {',
    '    if (cm < ESIK_CM) {',
    '      sonGorulme = millis();                  // araç hâlâ sensörün önünde: sayacı sıfırla',
    '    } else if (millis() - sonGorulme >= BEKLE_MS) {',
    '      if (kolIndir()) kolAcik = false;        // araç gitti: kol iniyor (araç belirirse geri kalkar)',
    '      else sonGorulme = millis();',
    '    }',
    '  }',
    '  delay(60);                                  // önceki sesin yankısı bitsin',
    '}',
    '',
    '// TASLAK: gerçek parçada denenmedi. Önce elini sensörün 10 cm önüne tut, Seri Port Ekranı\'nda 10\'a yakın bir sayı gör.',
    '// Kol ters yöne dönerse M20\'nin AO vidalarındaki iki jumper\'ın yerini değiştir.',
  ].join('\n');

  let ic = null, T = null, r3 = null;
  let aktif = false, basliyor = false, kutu = null, dugme = null, sahneEl = null, yerNot = null, olcuEl = null;
  let sahne = null, arac = null, aracIc = null, tekerler = [], vurusKutu = null;
  let isinKoni = null, isinCizgi = null, isinNokta = null, olcuCizgi = null, olcuUc = [];
  let kolD = [], kolP = null, kolQ = null, eksenV = null, pinyonD = [], pinQ = null, teller = [], telAci = null;
  let saklanan = null, raf = 0, sonZ = 0, surukle = false, aracSoz = null, aracHazir = false;
  const el = {};
  const D = {                       // benzetim durumu (Arduino kodundaki değişkenlerin karşılığı)
    x: 0, git: false, ms: 0,
    durum: 'asagida',               // asagida | kalkiyor | yukarida | iniyor
    aci: 0, aBas: 0, aHedef: 0, sure: 0, hareketBas: 0, sekme: null,
    sonGorulme: 0, cm: null, hit: null, altinda: false, ihlal: 0,
    takip: false, kam: null, kullanici: false,
  };

  const kis = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  const rad = Math.PI / 180;
  const yumusat = (t) => t * t * (3 - 2 * t);              // ease-in-out
  const L = () => AYAR.aracBoy[0];                         // araç uzunluğu (x)

  // ------------------------------------------------------------------ sensör (koni = 9 ışın, ışın - kutu kesişimi)
  function isinYonu(faz) {
    const y = AYAR.sensorIsinYon, n = Math.hypot(y[0], y[2]) || 1, c = Math.cos(faz), s = Math.sin(faz);
    return [(y[0] * c + y[2] * s) / n, 0, (-y[0] * s + y[2] * c) / n];
  }
  function isinKutu(o, d, lo, hi) {
    let t0 = 0, t1 = AYAR.sensorMenzilMm;
    for (let i = 0; i < 3; i++) {
      if (Math.abs(d[i]) < 1e-9) { if (o[i] < lo[i] || o[i] > hi[i]) return null; continue; }
      let a = (lo[i] - o[i]) / d[i], b = (hi[i] - o[i]) / d[i];
      if (a > b) { const k = a; a = b; b = k; }
      t0 = Math.max(t0, a); t1 = Math.min(t1, b);
      if (t0 > t1) return null;
    }
    return t0;
  }
  function aracKutusu() {
    const h = AYAR.aracBoy;
    return [[D.x - h[0] / 2, AYAR.aracTabanY, AYAR.aracMerkezZ - h[2] / 2 + AYAR.aracGovdePay], [D.x + h[0] / 2, AYAR.aracTabanY + h[1], AYAR.aracMerkezZ + h[2] / 2]];
  }
  function olc() {                  // en yakın ışının uzaklığı (mm) ve vuruş noktası; araç yoksa null
    const o = AYAR.sensorIsinNokta, k = aracKutusu();
    let en = null, hit = null;
    for (let i = -4; i <= 4; i++) {
      const d = isinYonu(i / 4 * AYAR.sensorKoniDerece / 2 * rad);
      const t = isinKutu(o, d, k[0], k[1]);
      if (t !== null && (en === null || t < en)) { en = t; hit = [o[0] + d[0] * t, o[1], o[2] + d[2] * t]; }
    }
    D.hit = hit;
    return en;
  }
  function aracAltinda() {          // fiziksel: araç kolun yoluna (kol x'inde) giriyor mu?
    const h = AYAR.kolKalinlik / 2 + 2;
    return D.x - L() / 2 < AYAR.kolX + h && D.x + L() / 2 > AYAR.kolX - h;
  }

  // ------------------------------------------------------------------ LEGO yapı taşları (sahne süsü)
  const R = { beyaz: 0xf2f3f2, kirmizi: 0xc4281c, turuncu: 0xf08a24, sari: 0xf5cd2a, mavi: 0x1e5aa8, cam: 0x7fb8e6,
    yesil: 0x3f8f4a, kahve: 0x6b4a2f, kald1: 0xb9c0c5, kald2: 0xaeb5ba, koyu: 0x4d5258, zemin: 0x7f8a92, siyah: 0x23272b };
  const malzSoz = {};
  function M(renk, ek) {
    const k = renk + (ek ? JSON.stringify(ek) : '');
    return malzSoz[k] || (malzSoz[k] = new T.MeshStandardMaterial(Object.assign({ color: renk, roughness: 0.38, metalness: 0 }, ek || {})));
  }
  function isle(m, golge) { m.castShadow = golge !== false; m.receiveShadow = true; m.userData.br = 1; return m; }
  function kutuMesh(g, malz, en, boy, derin, x, y, z, golge) {     // y: alt yüz
    const m = isle(new T.Mesh(new T.BoxGeometry(en, boy, derin), malz), golge);
    m.position.set(x, y + boy / 2, z);
    g.add(m);
    return m;
  }
  let studGeo = null;
  function studlar(g, malz, noktalar) {                            // noktalar: [x, y(taban), z]; tek InstancedMesh
    if (!noktalar.length) return;
    studGeo = studGeo || new T.CylinderGeometry(2.4, 2.4, 1.7, 10).translate(0, 0.85, 0);
    const im = isle(new T.InstancedMesh(studGeo, malz, noktalar.length), true);
    const d = new T.Object3D();
    noktalar.forEach((p, i) => { d.position.set(p[0], p[1], p[2]); d.updateMatrix(); im.setMatrixAt(i, d.matrix); });
    im.instanceMatrix.needsUpdate = true;
    g.add(im);
  }
  function izgara(x0, x1, z0, z1, y, atla) {                       // 8 mm ızgara hücre merkezleri
    const n = [];
    for (let x = x0 + 4; x < x1; x += 8) for (let z = z0 + 4; z < z1; z += 8) if (!atla || !atla(x, z)) n.push([x, y, z]);
    return n;
  }
  function tabelaDoku() {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const x = c.getContext('2d');
    x.fillStyle = '#c4281c'; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = '#f2f3f2'; x.lineWidth = 12; x.beginPath();
    for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4, px = 128 + 108 * Math.cos(a), py = 128 + 108 * Math.sin(a); if (i) x.lineTo(px, py); else x.moveTo(px, py); }
    x.closePath(); x.stroke();
    x.fillStyle = '#f2f3f2'; x.font = '800 78px system-ui, Segoe UI, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('DUR', 128, 134);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
    return t;
  }
  function yolDoku() {
    const a = AYAR, W = a.yolX[1] - a.yolX[0], H = a.yolZ[1] - a.yolZ[0], k = 2;
    const c = document.createElement('canvas'); c.width = W * k; c.height = H * k;
    const x = c.getContext('2d');
    x.fillStyle = '#50565c'; x.fillRect(0, 0, c.width, c.height);
    x.strokeStyle = 'rgba(0,0,0,0.28)'; x.lineWidth = 3;
    for (let u = 0; u <= W; u += 128) { x.beginPath(); x.moveTo(u * k, 0); x.lineTo(u * k, c.height); x.stroke(); }
    x.beginPath(); x.moveTo(0, 128 * k); x.lineTo(c.width, 128 * k); x.stroke();
    x.fillStyle = 'rgba(242,243,242,0.92)';                       // kenar çizgileri
    x.fillRect(0, 7 * k, c.width, 4 * k); x.fillRect(0, c.height - 11 * k, c.width, 4 * k);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = Math.min(8, r3.renderer.capabilities.getMaxAnisotropy());
    return t;
  }
  function kulubeKur(g, cx, cz) {
    const bey = M(R.beyaz), kir = M(R.kirmizi);
    for (let c = 0; c < 5; c++) {                                 // 5 tuğla sırası, 6x6 stud
      const y = c * 9.6, h = 9.4;
      kutuMesh(g, bey, 47.8, h, 8, cx, y, cz + 20);
      kutuMesh(g, bey, 47.8, h, 8, cx, y, cz - 20);
      kutuMesh(g, bey, 8, h, 31.8, cx - 20, y, cz);
      kutuMesh(g, bey, 8, h, 31.8, cx + 20, y, cz);
    }
    kutuMesh(g, bey, 47.8, 0.8, 47.8, cx, 0, cz, false);
    // pencere (1x2x2 cam) ve kapı: duvara yapışık ince parçalar
    const camM = M(R.cam, { transparent: true, opacity: 0.72, roughness: 0.1 }), cerceve = M(R.koyu);
    const pencere = (px, py, pz, ex, ey, ez) => { kutuMesh(g, cerceve, ex + (ex < 1 ? 0 : 3), ey + 3, ez + (ez < 1 ? 0 : 3), px, py - 1.5, pz, false); kutuMesh(g, camM, ex, ey, ez, px + (ex < 1 ? (px > cx ? 0.5 : -0.5) : 0), py, pz + (ez < 1 ? 0 : 0.6), false); };
    pencere(cx - 9, 19.2, cz + 24.2, 18, 18, 0.6);
    pencere(cx - 24.2, 19.2, cz, 0.6, 18, 18);
    pencere(cx + 24.2, 19.2, cz, 0.6, 18, 18);
    kutuMesh(g, M(R.mavi), 14, 33, 0.8, cx + 13, 0.8, cz + 24.3, false);   // kapı
    kutuMesh(g, M(R.sari), 1.6, 3, 1.2, cx + 17.5, 16, cz + 24.9, false);  // kol
    kutuMesh(g, kir, 64, 3.2, 64, cx, 48, cz);                    // çatı: 8x8 plaka
    kutuMesh(g, kir, 48, 3.2, 48, cx, 51.2, cz);
    studlar(g, kir, izgara(cx - 24, cx + 24, cz - 24, cz + 24, 54.4));
  }
  function agacKur(g, x, z, k) {
    const y = 0;
    const g1 = M(R.yesil, { flatShading: true }), gk = M(R.kahve);
    const govde = isle(new T.Mesh(new T.CylinderGeometry(2.4, 2.4, 14 * k, 10), gk));
    govde.position.set(x, y + 7 * k, z); g.add(govde);
    [[13 * k, 24 * k], [10 * k, 38 * k], [6.5 * k, 49 * k]].forEach((p) => {
      const m = isle(new T.Mesh(new T.IcosahedronGeometry(p[0], 1), g1));
      m.position.set(x, y + p[1], z); g.add(m);
    });
  }
  function koniKur(g, x, z) {
    const tur = M(R.turuncu), bey = M(R.beyaz);
    kutuMesh(g, tur, 8, 1.6, 8, x, 1.6, z);
    const c = isle(new T.Mesh(new T.CylinderGeometry(1.5, 3.2, 12, 14), tur)); c.position.set(x, 3.2 + 6, z); g.add(c);
    const b = isle(new T.Mesh(new T.CylinderGeometry(2.2, 2.55, 2.6, 14), bey)); b.position.set(x, 3.2 + 6.2, z); g.add(b);
  }
  function lambaKur(g, x, z) {
    const koyu = M(R.koyu);
    kutuMesh(g, M(R.kald2), 16, 3.2, 16, x, 0, z);
    const d = isle(new T.Mesh(new T.CylinderGeometry(2.4, 2.4, 80, 10), koyu)); d.position.set(x, 3.2 + 40, z); g.add(d);
    kutuMesh(g, koyu, 4, 4, 26, x, 80, z - 10);
    kutuMesh(g, M(0xfff0b8, { emissive: 0xffe082, emissiveIntensity: 0.9 }), 10, 4, 12, x, 76, z - 20, false);
  }
  function tabelaKur(g, x, z) {
    const dire = isle(new T.Mesh(new T.CylinderGeometry(2.4, 2.4, 52, 10), M(R.kald2))); dire.position.set(x, 26, z); g.add(dire);
    kutuMesh(g, M(R.kald2), 8, 1.6, 8, x, 0, z, false);
    const yz = [M(R.beyaz), new T.MeshStandardMaterial({ map: tabelaDoku(), roughness: 0.4 }), new T.MeshStandardMaterial({ color: R.beyaz, roughness: 0.4 })];
    const ic2 = isle(new T.Mesh(new T.CylinderGeometry(14, 14, 2.4, 8), yz));
    ic2.rotation.y = Math.PI / 8;
    const dis = new T.Group(); dis.add(ic2);
    dis.rotation.z = Math.PI / 2;                                  // yüz -X'e bakar: sürücü +X'e giderken okur
    dis.position.set(x - 2.4, 62, z);
    g.add(dis);
  }
  function sahneKur() {
    const a = Object.assign({}, AYAR, { aracMerkezZ: AYAR.aracMerkezZ - AYAR.sahneKay[1] }), g = new T.Group();
    sahne = new T.Group(); sahne.name = 'br_sahne'; sahne.add(g);
    g.position.set(AYAR.sahneKay[0], 0, AYAR.sahneKay[1]);
    const [xa, xb] = a.yolX, [za, zb] = a.yolZ, zN = -368, zF = 296;
    const bos = (x, z) => { const u = x + AYAR.sahneKay[0], v = z + AYAR.sahneKay[1]; return u > -84 && u < 200 && v > -260 && v < 122; };   // modelin ve powerbank'ın altı düz
    // taban plakası + yol
    kutuMesh(g, M(R.zemin), xb - xa, 3.2, zF - zN, (xa + xb) / 2, -9.6, (zN + zF) / 2, false);
    kutuMesh(g, M(R.koyu), xb - xa, 3.2, zb - za, (xa + xb) / 2, -6.4, (za + zb) / 2, false);
    const yz = new T.Mesh(new T.PlaneGeometry(xb - xa, zb - za), new T.MeshStandardMaterial({ map: yolDoku(), roughness: 0.85 }));
    yz.rotation.x = -Math.PI / 2; yz.position.set((xa + xb) / 2, -3.18, (za + zb) / 2); yz.receiveShadow = true; yz.userData.br = 1; g.add(yz);
    // kaldırım plakaları (16 stud = 128 mm), stud'lı; yol kenarında düz karo sırası
    const noktalar = { k1: [], k2: [] };
    for (let i = 0; i < 8; i++) {
      const x0 = xa + 128 * i, k = i % 2 ? 'k2' : 'k1', mal = M(i % 2 ? R.kald2 : R.kald1);
      kutuMesh(g, mal, 127.6, 6.4, zN === 0 ? 0 : (za - zN) - 0.4, x0 + 64, -6.4, (zN + za) / 2, false);
      kutuMesh(g, mal, 127.6, 6.4, (zF - zb) - 0.4, x0 + 64, -6.4, (zb + zF) / 2, false);
      noktalar[k] = noktalar[k].concat(izgara(x0, x0 + 128, zN, za - 8, 0, bos), izgara(x0, x0 + 128, zb + 8, zF, 0));
    }
    studlar(g, M(R.kald1), noktalar.k1);
    studlar(g, M(R.kald2), noktalar.k2);
    const tile = (renk, list, en, derin, h, y) => {
      const im = isle(new T.InstancedMesh(new T.BoxGeometry(en, h, derin), M(renk), list.length), false);
      const d = new T.Object3D();
      list.forEach((p, i) => { d.position.set(p[0], y + h / 2, p[1]); d.updateMatrix(); im.setMatrixAt(i, d.matrix); });
      g.add(im);
    };
    const kb = [], kg = [];
    for (let i = 0; i < 32; i++) { const x = xa + 16 + 32 * i; (i % 2 ? kg : kb).push([x, za - 4], [x, zb + 4]); }
    tile(R.beyaz, kb, 31.8, 7.8, 1.6, 0); tile(R.kald2, kg, 31.8, 7.8, 1.6, 0);
    const cizgi = [];                                              // orta şerit kesik çizgileri (8x32 karo)
    for (let i = 0; i < 16; i++) { const x = xa + 40 + 64 * i; if (Math.abs(x - 42) > 52) cizgi.push([x, a.aracMerkezZ]); }
    tile(R.beyaz, cizgi, 31.8, 7.8, 0.8, a.aracTabanY);
    const dur = []; for (let z = za + 12; z < zb - 8; z += 32) dur.push([42, z]);   // DUR çizgisi: x 38..46, kolun hemen önünde
    tile(R.beyaz, dur, 7.8, 31.8, 0.8, a.aracTabanY);
    kulubeKur(g, -150, -24);
    tabelaKur(g, 6, 246);
    lambaKur(g, -300, 254);
    agacKur(g, -520, -60, 1); agacKur(g, -330, -100, 0.85); agacKur(g, -440, 266, 1); agacKur(g, 190, 262, 0.9);
    koniKur(g, -36, 12); koniKur(g, -20, 12);
    // ışın: koni (yarı saydam) + eksen çizgisi + vuruş noktası
    const kg2 = new T.ConeGeometry(1, 1, 28, 1, true).translate(0, -0.5, 0);
    isinKoni = new T.Mesh(kg2, new T.MeshBasicMaterial({ color: 0x3aa655, transparent: true, opacity: 0.2, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
    isinKoni.frustumCulled = false; isinKoni.renderOrder = 5; sahne.add(isinKoni);
    isinCizgi = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(), new T.Vector3(0, 0, 1)]), new T.LineBasicMaterial({ color: 0x3aa655, transparent: true, opacity: 0.85, toneMapped: false }));
    isinCizgi.frustumCulled = false; isinCizgi.renderOrder = 6; sahne.add(isinCizgi);
    isinNokta = new T.Mesh(new T.SphereGeometry(2.6, 14, 10), new T.MeshBasicMaterial({ color: 0x3aa655, toneMapped: false }));
    isinNokta.renderOrder = 6; sahne.add(isinNokta);
    // 3B ölçü çizgisi: sensör ile vuruş noktası arası, -X'e kaydırılmış, uçlarında ok başları + uzatma çizgileri
    const om = new T.LineBasicMaterial({ color: 0x1f2933, depthTest: false, transparent: true, toneMapped: false });
    olcuCizgi = new T.LineSegments(new T.BufferGeometry().setFromPoints(Array.from({ length: 6 }, () => new T.Vector3())), om);
    olcuCizgi.frustumCulled = false; olcuCizgi.renderOrder = 20; sahne.add(olcuCizgi);
    const ok = new T.ConeGeometry(1.6, 6, 10).translate(0, -3, 0);
    olcuUc = [0, 1].map(() => { const m = new T.Mesh(ok, new T.MeshBasicMaterial({ color: 0x1f2933, depthTest: false, toneMapped: false })); m.renderOrder = 20; sahne.add(m); return m; });
    r3.sahne.add(sahne);
  }

  // ------------------------------------------------------------------ araç (GLB, gzip+base64; file:// ile çalışır)
  function aracYukle() {
    if (aracSoz) return aracSoz;
    aracSoz = new Promise((coz, red) => {
      const b64 = window.BARIYER_ARAC_GLB;
      if (!b64) { red(new Error('model/arac-gom.js yüklenemedi')); return; }
      window.BARIYER_ARAC_GLB = null;
      const s = atob(b64), u8 = new Uint8Array(s.length);
      for (let i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i);
      new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer().then((buf) => {
        const t = S.ic().T;
        new t.GLTFLoader().parse(buf, '', coz, red);
      }, red);
    }).then((gltf) => { aracKur(gltf); aracHazir = true; });
    aracSoz.catch((e) => { console.error(e); if (el['br-not']) el['br-not'].textContent = 'Araç modeli açılamadı.'; });
    return aracSoz;
  }
  function aracKur(gltf) {
    const t = S.ic().T, kok = gltf.scene;
    kok.updateMatrixWorld(true);
    const kt = new t.Box3().setFromObject(kok), mrk = kt.getCenter(new t.Vector3());
    const gorulen = new Set();
    kok.traverse((m) => {
      if (!m.isMesh) return;
      m.castShadow = true; m.receiveShadow = true;
      (Array.isArray(m.material) ? m.material : [m.material]).forEach((mt) => {
        if (gorulen.has(mt)) return;
        gorulen.add(mt);
        if (mt.metalness > 0.4) { mt.metalness = 0.35; mt.roughness = Math.max(mt.roughness, 0.45); }   // ortam haritası yok: metal kararmasın
      });
    });
    aracIc = new t.Group();
    aracIc.add(kok);
    kok.position.set(-mrk.x, -kt.min.y, -mrk.z);                 // taban zeminde, xz merkezde
    arac = new t.Group();
    arac.name = 'arac_gecir';
    arac.add(aracIc);
    aracIc.rotation.y = Math.PI / 2;                              // model +Z ön -> sahne +X (yol yönü)
    const bx = kt.max.x - kt.min.x, by = kt.max.y - kt.min.y, bz = kt.max.z - kt.min.z;
    AYAR.aracBoy = [bz, by, bx];
    tekerler = AYAR.tekerDugumleri.map((ad) => kok.getObjectByName(ad)).filter(Boolean).map((n) => ({ n, q: n.quaternion.clone() }));
    vurusKutu = new t.Mesh(new t.BoxGeometry(bz, by, bx), new t.MeshBasicMaterial({ visible: false }));
    vurusKutu.position.set(0, by / 2, 0);
    arac.add(vurusKutu);
  }

  function kolBagla() {
    kolD = AYAR.kolDugumleri.map((a) => r3.adla.get(a)).filter((d) => d && d.nesne);
    kolP = new T.Vector3(AYAR.kolMerkez[0], AYAR.kolMerkez[1], AYAR.kolMerkez[2]);
    eksenV = new T.Vector3(AYAR.kolEksen[0], AYAR.kolEksen[1], AYAR.kolEksen[2]).normalize();
    kolQ = new T.Quaternion();
    pinyonD = kolD.filter((d) => AYAR.pinyonDugumleri.includes(d.ad)); pinQ = new T.Quaternion();
    // motor kablosu: masadaki kısmı modelden, masaya inen kavis her karede yeniden (çizimdeki motor_kablosu ile aynı kural)
    const C = AYAR.kabloYer;
    teller = ['kablo_motor_0', 'kablo_motor_1'].map((ad) => {
      const d = r3.adla.get(ad); if (!d || !d.veri) return null;
      let i = 0, en = 1e9; d.veri.yol.forEach((q, k) => { const u = Math.hypot(q[0] - C[0], q[1] - C[1], q[2] - C[2]); if (u < en) { en = u; i = k; } });
      const kuyruk = d.veri.yol.slice(i).map((q) => new T.Vector3(q[0], q[1], q[2])), m = new T.Mesh(new T.BufferGeometry(), new T.MeshStandardMaterial({ color: d.veri.renk, roughness: 0.55 }));
      m.castShadow = true; m.userData.br = 1; m.raycast = () => {}; sahne.add(m);
      return { d, kuyruk, kay: kuyruk[0].clone().sub(new T.Vector3(C[0], C[1], C[2])), r: (d.veri.cap_mm || 1.6) / 2, m };
    }).filter(Boolean);
  }
  function kolPoz(derece) {
    kolQ.setFromAxisAngle(eksenV, AYAR.kolYon * derece * rad);
    kolD.forEach((d) => {
      d.nesne.position.copy(d.taban).sub(kolP).applyQuaternion(kolQ).add(kolP);
      d.nesne.quaternion.copy(kolQ).multiply(d.tabanQ);
    });
    pinQ.setFromAxisAngle(eksenV, AYAR.kolYon * derece * AYAR.disliOran * rad);
    pinyonD.forEach((d) => { d.nesne.quaternion.copy(kolQ).multiply(pinQ).multiply(d.tabanQ); });
    if (telAci !== null && Math.abs(telAci - derece) < 0.05) return;
    telAci = derece;
    const E = new T.Vector3(...AYAR.kabloCikis).sub(kolP).applyQuaternion(kolQ).add(kolP), C = AYAR.kabloYer, u = kis(derece / AYAR.kolAcikDerece, 0, 1), sis = AYAR.kabloSis[0] + (AYAR.kabloSis[1] - AYAR.kabloSis[0]) * u;
    const e2 = [E.x + 6 + sis, E.y - 4, E.z + 1], bas = [[E.x, E.y, E.z], [E.x + 2.2, E.y, E.z], e2, [(e2[0] + C[0]) / 2 + sis * 1.4, (e2[1] + C[1]) / 2, (e2[2] + C[2]) / 2 + 4], [C[0] + 0.5, C[1] + 10, C[2]]];
    teller.forEach((t) => {
      const yol = bas.map((q) => new T.Vector3(q[0], q[1], q[2]).add(t.kay)).concat(t.kuyruk);
      t.m.geometry.dispose(); t.m.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(yol, false, 'centripetal'), 150, t.r, 7, false);
    });
  }
  function sekmePay() {             // dayanağa vuruşta küçük sekme (yalnız görsel; karar D.aci'ye bakar)
    if (!D.sekme) return 0;
    const t = (D.ms - D.sekme.t0) / 1000;
    if (t > 0.55) { D.sekme = null; return 0; }
    return D.sekme.yon * D.sekme.gen * Math.exp(-t * 8) * Math.abs(Math.sin(t * 19));
  }
  const V = () => (V.v = V.v || {});
  function gorselGuncelle(zaman) {
    const h = AYAR.aracBoy, o = AYAR.sensorIsinNokta;
    // araç + tekerlek dönüşü (yol uzunluğu / yarıçap)
    arac.position.set(D.x, AYAR.aracTabanY, AYAR.aracMerkezZ);
    const th = (D.x - AYAR.aracBaslangicX) / AYAR.tekerYaricap, qx = V().qx || (V().qx = new T.Quaternion());
    qx.setFromAxisAngle(V().ex || (V().ex = new T.Vector3(1, 0, 0)), th);
    tekerler.forEach((w) => w.n.quaternion.copy(qx).multiply(w.q));
    // ışın: koni, eksen, vuruş noktası; renk karara göre
    const yakin = D.cm !== null && D.cm < AYAR.esikCm, renk = yakin ? 0xff3b30 : 0x3aa655;
    const uz = D.cm === null ? AYAR.sensorMenzilMm : D.cm * AYAR.mmCm, d0 = isinYonu(0);
    const yon = V().yon || (V().yon = new T.Vector3()), ek = V().ek || (V().ek = new T.Vector3(0, -1, 0));
    yon.set(d0[0], d0[1], d0[2]);
    isinKoni.position.set(o[0], o[1], o[2]);
    isinKoni.quaternion.setFromUnitVectors(ek, yon);
    const yar = Math.tan(AYAR.sensorKoniDerece / 2 * rad) * uz;
    isinKoni.scale.set(yar, uz, yar);
    isinKoni.material.color.setHex(renk);
    isinKoni.material.opacity = yakin ? 0.26 : 0.17;
    const p = isinCizgi.geometry.attributes.position;
    p.setXYZ(0, o[0], o[1], o[2]); p.setXYZ(1, o[0] + d0[0] * uz, o[1], o[2] + d0[2] * uz); p.needsUpdate = true;
    isinCizgi.material.color.setHex(renk);
    // 3B ölçü çizgisi
    const vis = D.cm !== null && D.hit;
    olcuCizgi.visible = !!vis; olcuUc.forEach((u) => { u.visible = !!vis; }); olcuEl.hidden = !vis;
    if (vis) {
      const kay = -16, a = [o[0] + kay, o[1], o[2]], b = [D.hit[0] + kay, D.hit[1], D.hit[2]];
      const q = olcuCizgi.geometry.attributes.position;
      q.setXYZ(0, o[0], o[1], o[2]); q.setXYZ(1, a[0], a[1], a[2]);
      q.setXYZ(2, D.hit[0], D.hit[1], D.hit[2]); q.setXYZ(3, b[0], b[1], b[2]);
      q.setXYZ(4, a[0], a[1], a[2]); q.setXYZ(5, b[0], b[1], b[2]); q.needsUpdate = true;
      const dv = new T.Vector3(b[0] - a[0], 0, b[2] - a[2]).normalize();
      olcuUc[0].position.set(a[0], a[1], a[2]); olcuUc[0].quaternion.setFromUnitVectors(ek.set(0, -1, 0), dv);
      olcuUc[1].position.set(b[0], b[1], b[2]); olcuUc[1].quaternion.setFromUnitVectors(ek.set(0, -1, 0), dv.clone().negate());
      V().orta = (V().orta || new T.Vector3()).set((a[0] + b[0]) / 2, a[1] + 7, (a[2] + b[2]) / 2);
      olcuEtiketi(V().orta, D.cm.toFixed(1).replace('.', ',') + ' cm');
    }
    isinNokta.visible = !!D.hit && D.cm !== null;
    if (D.hit) isinNokta.position.set(D.hit[0], D.hit[1], D.hit[2]);
    isinNokta.material.color.setHex(renk);
    return h;
  }
  function olcuEtiketi(nokta, yazi) {
    const v = nokta.clone().project(r3.kamera), c = r3.tuval.getBoundingClientRect(), s = sahneEl.getBoundingClientRect();
    olcuEl.textContent = yazi;
    const on = v.z > -1 && v.z < 1;
    olcuEl.style.visibility = on ? 'visible' : 'hidden';
    olcuEl.style.left = (c.left - s.left + (v.x * 0.5 + 0.5) * c.width) + 'px';
    olcuEl.style.top = (c.top - s.top + (-v.y * 0.5 + 0.5) * c.height) + 'px';
  }

  // ------------------------------------------------------------------ aracı sınırla (kol kapalıyken önünde durur)
  function xSinirla(x) {
    x = kis(x, AYAR.aracBaslangicX, AYAR.aracBitisX);
    if (D.aci < AYAR.kolEngelDerece) {
      const onKolX = AYAR.kolX - AYAR.kolKalinlik / 2 - AYAR.durBosluk - L() / 2;   // merkez bu x'i geçemez
      if (D.x <= onKolX + 0.5) x = Math.min(x, onKolX);                              // kolun önündeyken geçemez
    }
    return x;
  }

  // ------------------------------------------------------------------ arayüz
  function kutuYer() {                                             // kutu yazı alanının altında durur: 3B sahneyi hiç örtmez (bilgisayar, telefon, yan çevrilmiş telefon)
    const p = document.getElementById('panel'); if (!p || kutu.hidden) return;
    const q = p.getBoundingClientRect(), s = kutu.style;
    s.position = 'fixed'; s.zIndex = '30'; s.right = 'auto'; s.left = q.left + 8 + 'px'; s.width = q.width - 16 + 'px'; s.bottom = innerHeight - q.bottom + 8 + 'px'; s.maxHeight = q.height - 16 + 'px';
  }
  window.addEventListener('resize', () => { if (aktif) kutuYer(); });
  function kutuKur() {
    kutu = document.createElement('section');
    kutu.id = 'br-kutu';
    kutu.setAttribute('aria-label', 'Aracı geçir');
    kutu.hidden = true;
    kutu.innerHTML =
      '<div class="br-ust"><h2>Aracı geçir</h2><button type="button" class="br-kapat" id="br-kapat">Bitir</button></div>' +
      '<p class="br-ipucu">Aracı sürükle ya da <b>Aracı gönder</b>e bas. Sensör mesafeyi ölçer, kart karar verir.</p>' +
      '<div class="br-dugmeler"><button type="button" class="br-b" id="br-gonder">Aracı gönder</button>' +
      '<button type="button" class="br-b br-ikincil" id="br-dur">Durdur</button>' +
      '<button type="button" class="br-b br-ikincil" id="br-basa">Başa al</button></div>' +
      '<label class="br-takip"><input type="checkbox" id="br-takip"> Takip et</label>' +
      '<div class="br-okuma"><span class="br-ad">Mesafe</span><span class="br-cubuk"><i id="br-mesafe-c"></i><u id="br-esik-i"></u></span><b id="br-mesafe-d">—</b></div>' +
      '<div class="br-okuma"><span class="br-ad">Kol açısı</span><span class="br-cubuk"><i id="br-aci-c"></i></span><b id="br-aci-d">0°</b></div>' +
      '<p class="br-karar" id="br-karar" role="status" aria-live="polite" data-k="asagida">Kol aşağıda</p>' +
      '<p class="br-not" id="br-not"></p>' +
      '<p class="br-pay">Karar: mesafe <code>&lt; ' + AYAR.esikCm + ' cm</code> ise kol kalkar. Araç gidince <code>' + (AYAR.beklemeMs / 1000) + ' sn</code> bekler, kol iner. Araç kolun altındaysa sensör onu görür: kol inmez.</p>' +
      '<details class="br-kod"><summary>Arduino kodu</summary><pre id="br-kod"></pre>' +
      '<p class="br-pay">Kalkma süresi (' + AYAR.kalkmaMs + ' ms) varsayımdır: gerçek parçada kol dayanağa yaslanana kadar ayarlanır.</p></details>';
    sahneEl.appendChild(kutu);
    kutu.querySelector('#br-kod').textContent = KOD;
    ['br-mesafe-c', 'br-mesafe-d', 'br-aci-c', 'br-aci-d', 'br-karar', 'br-not', 'br-esik-i', 'br-gonder', 'br-dur', 'br-takip'].forEach((k) => { el[k] = kutu.querySelector('#' + k); });
    el['br-esik-i'].style.left = (AYAR.esikCm * AYAR.mmCm / AYAR.sensorMenzilMm * 100) + '%';
    kutu.querySelector('#br-kapat').addEventListener('click', bitir);
    kutu.querySelector('#br-gonder').addEventListener('click', gonder);
    kutu.querySelector('#br-dur').addEventListener('click', () => { D.git = false; });
    kutu.querySelector('#br-basa').addEventListener('click', basaAl);
    el['br-takip'].addEventListener('change', () => takipAyarla(el['br-takip'].checked));
    olcuEl = document.createElement('div');
    olcuEl.className = 'br-olcu'; olcuEl.id = 'br-olcu'; olcuEl.hidden = true; olcuEl.setAttribute('aria-hidden', 'true');
    sahneEl.appendChild(olcuEl);
  }
  function dugmeKur() {
    dugme = document.createElement('button');
    dugme.type = 'button'; dugme.id = 'br-dugme'; dugme.className = 'br-dugme'; dugme.hidden = true;
    dugme.innerHTML = '<span aria-hidden="true">&#9654;</span> Aracı geçir';
    dugme.addEventListener('click', basla);
    sahneEl.appendChild(dugme);
    yerNot = document.createElement('p');
    yerNot.id = 'br-yertutucu'; yerNot.className = 'br-yertutucu'; yerNot.hidden = true;
    yerNot.textContent = 'Bariyer yer tutucudur: LEGO modeli çizim onayından sonra gelecek.';
    sahneEl.appendChild(yerNot);
  }

  // ------------------------------------------------------------------ sürükleme
  const ray = () => (ray.r = ray.r || new T.Raycaster());
  function isaretci(ev) {
    const c = r3.tuval.getBoundingClientRect();
    return new T.Vector2(((ev.clientX - c.left) / c.width) * 2 - 1, -((ev.clientY - c.top) / c.height) * 2 + 1);
  }
  function indi(ev) {
    if (!aktif || ev.button > 0 || !vurusKutu) return;
    const Rr = ray(); Rr.setFromCamera(isaretci(ev), r3.kamera);
    vurusKutu.updateMatrixWorld(true);
    if (Rr.intersectObject(vurusKutu, false).length) {
      surukle = true; D.git = false;
      r3.kontrol.enabled = false;
      r3.tuval.setPointerCapture && r3.tuval.setPointerCapture(ev.pointerId);
      r3.tuval.style.cursor = 'grabbing';
      ev.preventDefault(); ev.stopPropagation();
    }
  }
  function tasi(ev) {
    if (!aktif) return;
    const Rr = ray(); Rr.setFromCamera(isaretci(ev), r3.kamera);
    if (!surukle) { r3.tuval.style.cursor = vurusKutu && Rr.intersectObject(vurusKutu, false).length ? 'grab' : ''; return; }
    const d = Rr.ray.direction, o = Rr.ray.origin, y = AYAR.aracTabanY + AYAR.aracBoy[1] / 2;
    if (Math.abs(d.y) < 1e-4) return;
    const k = (y - o.y) / d.y;
    if (k <= 0) return;
    D.x = xSinirla(o.x + d.x * k);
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
  function gonder() {
    if (!aktif) return;
    if (D.x >= AYAR.aracBitisX - 1) D.x = AYAR.aracBaslangicX;
    D.git = true;
  }
  function basaAl() {
    if (!aktif) return;
    D.git = false; D.x = AYAR.aracBaslangicX;
  }

  // ------------------------------------------------------------------ kamera: başlangıçta araç + bariyer; "Takip et"
  function kamGit(p, h, sure) {
    D.kam = { t0: performance.now(), sure, p0: r3.kamera.position.clone(), h0: r3.kontrol.target.clone(), p1: p, h1: h };
  }
  function takipHedefi() { return new T.Vector3(D.x + 40, 45, AYAR.aracMerkezZ - 10); }
  function takipAyarla(ac) {
    D.takip = ac;
    if (ac) {
      const h = takipHedefi(), ofs = r3.kamera.position.clone().sub(r3.kontrol.target).multiplyScalar(AYAR.takipYakin);
      kamGit(h.clone().add(ofs), h, 700);
      D.kam.ofs = ofs;
    } else {
      const k = AYAR.kamera;
      kamGit(new T.Vector3(k.konum[0], k.konum[1], k.konum[2]), new T.Vector3(k.hedef[0], k.hedef[1], k.hedef[2]), 800);
    }
    ic.iste();
  }
  function kamKare() {
    const c = r3.kamera, kt = r3.kontrol.target;
    if (D.kam) {
      const k = D.kam, u = kis((performance.now() - k.t0) / k.sure, 0, 1), e = yumusat(u);
      if (D.takip && k.ofs) { const h = takipHedefi(); k.h1.copy(h); k.p1.copy(h).add(k.ofs); }
      c.position.lerpVectors(k.p0, k.p1, e); kt.lerpVectors(k.h0, k.h1, e);
      if (u >= 1) D.kam = null;
    } else if (D.takip && !D.kullanici) {
      const h = takipHedefi(), dl = h.sub(kt).multiplyScalar(0.12);
      kt.add(dl); c.position.add(dl);
    }
  }

  // ------------------------------------------------------------------ Arduino loop() karşılığı + görsel
  function hareketBaslat(durum, hedef) {
    D.durum = durum; D.aBas = D.aci; D.aHedef = hedef; D.hareketBas = D.ms;
    D.sure = Math.max(30, AYAR.kalkmaMs * Math.abs(hedef - D.aci) / AYAR.kolAcikDerece);
  }
  function karar(dt) {
    D.ms += dt * 1000;
    const esik = AYAR.esikCm, acik = AYAR.kolAcikDerece;
    const t = olc();
    D.cm = t === null ? null : t / AYAR.mmCm;
    D.altinda = aracAltinda();
    const gorur = D.cm !== null && D.cm < esik;
    let k = 'asagida', yazi = 'Kol aşağıda: yol boş', not = '';
    if (D.durum === 'kalkiyor' || D.durum === 'iniyor') {
      if (D.durum === 'iniyor' && gorur) {                         // kolIndir(): araç göründü, dur, geçen süre kadar geri kaldır
        hareketBaslat('kalkiyor', acik); D.sonGorulme = D.ms;
        not = 'Araç göründü: kol inmeyi bıraktı, geri kalkıyor.';
      }
      const oran = kis((D.ms - D.hareketBas) / D.sure, 0, 1);
      D.aci = D.aBas + (D.aHedef - D.aBas) * yumusat(oran);
      k = D.durum;
      yazi = D.durum === 'kalkiyor' ? 'Kol kalkıyor' : 'Kol iniyor';
      if (oran >= 1) {
        if (D.durum === 'kalkiyor') { D.durum = 'yukarida'; D.sonGorulme = D.ms; D.aci = acik; D.sekme = { t0: D.ms, yon: -1, gen: 4.2 }; }
        else { D.durum = 'asagida'; D.aci = 0; D.sekme = { t0: D.ms, yon: 1, gen: 3.2 }; }
      }
    } else if (D.durum === 'asagida') {
      D.aci = 0;
      if (gorur) { hareketBaslat('kalkiyor', acik); k = 'kalkiyor'; yazi = 'Kol kalkıyor'; }
      else if (D.cm !== null) { yazi = 'Araç görüldü ama uzak'; }
    } else {                                                       // yukarida
      D.aci = acik;
      k = 'yukarida';
      if (gorur) { D.sonGorulme = D.ms; yazi = D.altinda ? 'Kol açık: araç kolun altında' : 'Kol açık: araç sensörün önünde'; not = D.altinda ? 'Sensör aracı görüyor: kol inmez, sayaç sıfırda.' : ''; }
      else {
        const kalan = AYAR.beklemeMs - (D.ms - D.sonGorulme);
        if (kalan <= 0) { hareketBaslat('iniyor', 0); k = 'iniyor'; yazi = 'Kol iniyor'; }
        else { yazi = 'Kol açık: sensör boş, ' + (kalan / 1000).toFixed(1).replace('.', ',') + ' sn sonra iner'; not = 'Sayaç: ' + (kalan / 1000).toFixed(1).replace('.', ',') + ' sn'; }
      }
    }
    // denetim: kol inerken ya da inik iken (kolEngelDerece altında) araç kolun yolundaysa ihlal (olmamalı)
    if (D.altinda && D.aci < AYAR.kolEngelDerece - 1 && D.durum !== 'kalkiyor') D.ihlal++;
    return { k, yazi, not };
  }
  function kare(z) {
    raf = 0;
    if (!aktif) return;
    const dt = sonZ ? Math.min(AYAR.dtTavan, (z - sonZ) / 1000) : 1 / 60;
    sonZ = z;
    if (D.git && !surukle) {
      D.x = xSinirla(D.x + AYAR.aracHizMmSn * dt);
      if (D.x >= AYAR.aracBitisX - 0.5) D.git = false;
    }
    const sonuc = karar(dt);
    kolPoz(D.aci + sekmePay());
    kamKare();
    gorselGuncelle(z);
    guncelle(sonuc);
    ic.iste();
    raf = requestAnimationFrame(kare);
  }
  function guncelle(s) {
    const okuma = D.cm === null ? '—' : D.cm.toFixed(1).replace('.', ',') + ' cm';
    el['br-mesafe-d'].textContent = okuma;
    el['br-mesafe-c'].style.width = D.cm === null ? '0%' : kis(D.cm * AYAR.mmCm / AYAR.sensorMenzilMm * 100, 0, 100).toFixed(1) + '%';
    el['br-aci-d'].textContent = Math.round(D.aci) + '°';
    el['br-aci-c'].style.width = (D.aci / AYAR.kolAcikDerece * 100).toFixed(1) + '%';
    el['br-karar'].textContent = s.yazi;
    el['br-karar'].dataset.k = s.k;
    let n = s.not;
    const onKolX = AYAR.kolX - AYAR.kolKalinlik / 2 - AYAR.durBosluk - L() / 2;
    if (!n && D.aci < AYAR.kolEngelDerece && !D.git && D.x >= onKolX - 4 && D.x <= onKolX + 1) n = 'Araç kolun önünde bekliyor.';
    el['br-not'].textContent = n;
    el['br-gonder'].textContent = D.git ? 'Gidiyor…' : 'Aracı gönder';
    kutu.dataset.altinda = D.altinda ? '1' : '0';
    kutu.dataset.ihlal = String(D.ihlal);
    kutu.dataset.x = String(Math.round(D.x));
    kutu.dataset.git = D.git ? '1' : '0';
  }

  // ------------------------------------------------------------------ gölge / ışık / sınır (yalnız Aracı geçir sürerken)
  function golgeAc() {
    const rn = r3.renderer;
    saklanan.golgeHarita = rn.shadowMap.enabled; saklanan.golgeTur = rn.shadowMap.type;
    rn.shadowMap.enabled = true; rn.shadowMap.type = T.PCFShadowMap;
    let isik = null;
    r3.sahne.traverse((o) => { if (o.isDirectionalLight && !isik) isik = o; });
    if (isik) {
      saklanan.isik = { o: isik, p: isik.position.clone(), g: isik.castShadow };
      const yon = isik.position.clone().normalize(), mrk = new T.Vector3(-130, 0, 100);
      isik.target.position.copy(mrk); r3.sahne.add(isik.target); isik.target.updateMatrixWorld();
      isik.position.copy(mrk).addScaledVector(yon, 1400);
      isik.castShadow = true;
      isik.shadow.mapSize.set(2048, 2048);
      const c = isik.shadow.camera; c.left = -720; c.right = 720; c.top = -720 + 1440; c.bottom = -720; c.near = 100; c.far = 3200;
      c.updateProjectionMatrix();
      isik.shadow.bias = -0.0006; isik.shadow.normalBias = 0.9; isik.shadow.radius = 3;
    }
    r3.sahne.traverse((o) => {
      if (!o.isMesh || o.userData.br) return;
      if (o.material && !o.material.transparent && !o.material.isShaderMaterial) { o.castShadow = true; o.receiveShadow = true; }
    });
    r3.sahne.traverse((o) => { if (o.material) [].concat(o.material).forEach((m) => { m.needsUpdate = true; }); });
  }
  function golgeKapat() {
    const rn = r3.renderer, s = saklanan;
    if (s.isik) { s.isik.o.castShadow = s.isik.g; s.isik.o.position.copy(s.isik.p); r3.sahne.remove(s.isik.o.target); }
    rn.shadowMap.enabled = !!s.golgeHarita; rn.shadowMap.type = s.golgeTur;
    r3.sahne.traverse((o) => { if (o.material) [].concat(o.material).forEach((m) => { m.needsUpdate = true; }); });
  }

  // ------------------------------------------------------------------ başla / bitir
  async function basla() {
    if (aktif || basliyor) return;
    ic = S.ic(); T = ic.T; r3 = ic.r3;
    if (!r3 || !r3.dugumler || !r3.dugumler.length) return;
    basliyor = true; dugme.disabled = true;
    try { await aracYukle(); } catch (e) { basliyor = false; dugme.disabled = false; return; }
    basliyor = false; dugme.disabled = false;
    if (aktif || S.ekran() !== 'bitti') return;
    if (!sahne) { sahneKur(); kolBagla(); r3.sahne.add(arac); }
    aktif = true;
    sonZ = 0;
    D.x = AYAR.aracBaslangicX; D.git = false; D.ms = 0; D.durum = 'asagida'; D.aci = 0; D.cm = null; D.hit = null; D.sekme = null;
    D.hareketBas = 0; D.sonGorulme = 0; D.ihlal = 0; D.takip = false; D.kam = null; D.kullanici = false;
    el['br-takip'].checked = false;
    sahne.visible = true; arac.visible = true;
    telAci = null; teller.forEach((t) => { t.d.nesne.visible = false; });
    saklanan = { p: r3.kamera.position.clone(), h: r3.kontrol.target.clone(), sinir: r3.sinir, golgeler: r3.golgeler.map((g) => g.visible) };
    r3.golgeler.forEach((g) => { g.visible = false; });
    r3.sinir = new T.Box3(new T.Vector3(-760, -30, -300), new T.Vector3(440, 420, 420));
    r3.kamGecis = null;
    golgeAc();
    const k = AYAR.kamera;
    r3.kamera.position.set(k.konum[0], k.konum[1], k.konum[2]);
    r3.kontrol.target.set(k.hedef[0], k.hedef[1], k.hedef[2]);
    r3.kontrol.update();
    kutu.hidden = false; dugme.hidden = true; kutuYer();
    document.documentElement.dataset.gecir = '1';
    r3.tuval.addEventListener('pointerdown', indi, true);
    r3.tuval.addEventListener('pointermove', tasi, true);
    r3.tuval.addEventListener('pointerup', kalkti, true);
    r3.tuval.addEventListener('pointercancel', kalkti, true);
    r3.kontrol.addEventListener('start', kulBas); r3.kontrol.addEventListener('end', kulBit);
    kolPoz(0);
    gorselGuncelle(0);
    ic.iste();
    raf = requestAnimationFrame(kare);
  }
  function kulBas() { D.kullanici = true; D.kam = null; }
  function kulBit() { D.kullanici = false; }
  function bitir() {
    if (!aktif) return;
    aktif = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0; surukle = false;
    r3.kontrol.enabled = true;
    r3.tuval.removeEventListener('pointerdown', indi, true);
    r3.tuval.removeEventListener('pointermove', tasi, true);
    r3.tuval.removeEventListener('pointerup', kalkti, true);
    r3.tuval.removeEventListener('pointercancel', kalkti, true);
    r3.kontrol.removeEventListener('start', kulBas); r3.kontrol.removeEventListener('end', kulBit);
    r3.tuval.style.cursor = '';
    kolPoz(0);                                   // düğümler tam taban konumuna döner (taban/tabanQ'dan hesaplanır)
    sahne.visible = false; arac.visible = false; olcuEl.hidden = true;
    teller.forEach((t) => { t.d.nesne.visible = true; });
    golgeKapat();
    r3.golgeler.forEach((g, i) => { g.visible = saklanan.golgeler[i]; });
    r3.sinir = saklanan.sinir;
    r3.kamera.position.copy(saklanan.p); r3.kontrol.target.copy(saklanan.h); r3.kontrol.update();
    kutu.hidden = true;
    delete document.documentElement.dataset.gecir;
    ekranDugmesi();
    ic.iste();
  }
  function ekranDugmesi() {
    dugme.hidden = aktif || S.ekran() !== 'bitti';
    const Mo = window.YEL_MODEL;
    yerNot.hidden = !(Mo && Mo.yer_tutucu) || S.ekran() === 'giris' || S.ekran() === 'malzemeler';
  }

  function baslat() {
    sahneEl = document.getElementById('sahne');
    if (!sahneEl) return;
    kutuKur(); dugmeKur();
    S.olay.on('ekran', (v) => {
      if (aktif && v && v.kimlik !== 'bitti') bitir();
      if (v && v.kimlik === 'bitti' && !aracSoz) { ic = S.ic(); T = ic.T; setTimeout(aracYukle, 400); }   // sen okurken arka planda hazırlan
      ekranDugmesi();
    });
    S.olay.on('hazir', ekranDugmesi);
    ekranDugmesi();
    window.addEventListener('hashchange', () => { if (location.hash === '#gecir') { S.ekranGoster('bitti'); setTimeout(basla, 300); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', baslat); else baslat();
})();
