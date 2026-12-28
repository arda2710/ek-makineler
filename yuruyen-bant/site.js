/* Yel değirmeni sitesi — 3B çekirdek, ekran akışı ve genel API (site/SOZLESME.md, yelsite-1).
 * arac_prototip/site.js'ten (sentez-6) uyarlandı: kamera/sığdır, tuval boyu (B1), ters kabuk dış çizgi, envanter (B6),
 * adım motoru (KY: kayarak takılma, A: kablonun çizilmesi), yön etiketleri (B4), çizim döngüsü, tema, hareket azaltma,
 * adresler, __sim. Araca özgü olanlar çıkarıldı (elle yazılmış HAREKET, mandal/kafes, EK ekranları, CIP_ESLE, GLB
 * yükleyici): koreografi veriden kurulur (YEL.adimlar[].yeni/giris/kablolar, YEL.sahne.ayrik); model parça
 * kütüphanesinden gelir (YEL_MODEL.parcalar, yel-ag-1: her parça bir BufferGeometry, bütün örnekler onu paylaşır);
 * kablolar yol noktalarından TubeGeometry. Kanatlar (YEL.sahne.rotor) merkez/eksen çevresinde döner (arac'ın mandal pivot
 * dönmesinin sürekli hâli). Ders ekranlarını ders.js, Dene'yi kol.js çizer (YELSITE.ekranKaydet).
 * Veri: window.YEL (veri.js), model: window.YEL_MODEL (model/model.js), three.js 0.186.1: window.THREE.
 * file:// ile açılır: ağ, blob, eval, modül, Worker yok. Birim mm, +Y yukarı, +Z ön (kanatların baktığı yüz), +X sağ
 * (önden bakana göre). Rotor: eksen çevresinde sağ el kuralıyla +açı. */
(function () {
  'use strict';

  const Y = window.YEL;
  const T = window.THREE;
  const $ = (id) => document.getElementById(id);
  const uyg = $('uygulama'), panel = $('panel'), cubuk = $('cubuk'), altCubuk = $('alt-cubuk'), sayac = $('sayac');
  const oncekiDugme = $('onceki'), sonrakiDugme = $('sonraki'), durumYazi = $('durum-yazi'), sahneEl = $('sahne');
  const gorunusKutusu = $('gorunusler'), etiketKatmani = $('etiketler'), ipucu = $('ipucu'), sahneUst = $('sahne-ust');
  const ekranBaslik = $('ekran-baslik'), duyuruEl = $('duyuru');

  // ------------------------------------------------------------------ ayarlar (arac'tan; süreler sn)
  const VURGU_RENK = [1.0, 0x8a / 255, 0.0];       // dış çizgi #FF8A00 (sRGB; kılavuz görselleri, arac)
  const CIZGI_PX = 2.5;                               // dış çizgi kalınlığı (CSS pikseli)
  const EVRE_SURE = 0.8;                              // bir parça öbeğinin kayarak takılması
  const TAKILMA_SURE = 1.3;                           // masada kurulan alt grubun yerine kayması
  const KABLO_SURE = 1.1;                             // kablonun bir ucundan öbürüne çizilmesi
  // BASLA_GECIKME: kamera yerindeyken ("Tekrar oynat") ilk evreye kadar; ekran değişince ilk evre kamera geçişi
  // (KAMERA_SURE) bitince başlar: yeni parçalar dönen kadrajın dışında belirmesin (B3).
  const EVRE_ARA = 0.12, BASLA_GECIKME = 0.3, VURGU_SON = 0.5;
  const KAMERA_SURE = 0.9, GORUS = 26;                // kamera geçişi, dikey görüş açısı (derece)
  const CIP_SURE = 1400;                              // parça çipinin geçici vurgusu (ms)
  // Görünüş yönleri (hedeften kameraya, dünya). Veride yalnız adım kameraları var; öbür ekranlar için sabit.
  const GENEL_YON = [0.62, 0.52, 0.7];                // bütün model (arac k34): sağ-ön-üstten
  const ROTOR_YON = [0.36, 0.3, 1];                   // kanatlar dönerken: önden, hafif sağdan ve üstten
  const ENV_YON = [0, 0.91, 0.42];                    // envanter (arac): üstten, hafif önden
  const KENAR = true;                                 // LDraw kenar çizgileri (YEL_MODEL.parcalar[].kenar varsa)
  const ROTOR_KARE_EN_COK = Math.PI / 6;              // tekerlek yanılsamasına karşı karede en çok 30° (F1 R5)
  // yön etiketleri: +Z ön, +X sağ (önden bakana göre; SOZLESME.md §9 B4)
  const YONLER = [['Ön', [0, 0, 1]], ['Arka', [0, 0, -1]], ['Sağ', [1, 0, 0]], ['Sol', [-1, 0, 0]]];
  // P1 (SOZLESME-ONERI, tema-projeleri yaması): localStorage anahtarları projeye göre. Kimlik YEL.proje (veri.js),
  // yoksa <html data-proje> (index.html); ikisi de yoksa 'yel' (yel değirmeninin anahtarları değişmez). Aynı
  // kökteki projeler tema, ipucu, hareket ve sınav anahtarlarını paylaşmaz. Geçersiz kimlik ya da çelişki:
  // veriDenetle → __sim.hatalar.
  const PROJE_DESEN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  const PROJE_VERI = (Y && Y.proje !== undefined && Y.proje !== null) ? Y.proje : null;
  const PROJE_HTML = document.documentElement.getAttribute('data-proje');
  const PROJE = [PROJE_VERI, PROJE_HTML].find((p) => typeof p === 'string' && PROJE_DESEN.test(p)) || 'yel';
  const ONEK = PROJE + '-sim-';                       // localStorage anahtar öneki (MUST)
  // §9 H: hareket tercihi anahtarı — sözleşmede adı sabit, 'yel-sim-' önekinin bilinçli istisnası (sakla() kullanılmaz)
  const HAREKET_ANAHTAR = PROJE + '-hareket';
  // P2 (SOZLESME-ONERI): modele özgü arayüz sözü YEL.metin.<anahtar>'dan (düz metin); yoksa yel'in sözü (geri
  // uyumlu). Anahtarlar: hareket düğmesinin title'ı, 3B yazılı yedek cümlesi, soluk parça etiketi, Bitti özeti.
  const METIN_ANAHTARLARI = ['hareket_acik', 'hareket_kapali', 'yazili', 'soluk', 'ozet'];
  function metinAl(anahtar, varsayilan) {
    const m = Y && Y.metin;
    return (m && typeof m === 'object' && typeof m[anahtar] === 'string' && m[anahtar]) ? m[anahtar] : varsayilan;
  }
  const SOLUK_OPAK = 0.3;                             // §9 S: "Dene'de takılır" parçaların opaklığı (≤ 0,35)
  // §9 E: 3B uç etiketleri (sınıflar site.css: .etiket3b.kutup.kutup-arti / .kutup-eksi). S9 N1: kırmızı telin hangi
  // vidaya çizildiği VARSAYIM (tasarim.json y_kablo_vm.not, KILAVUZ Varsayımlar 17) → etiket yeri kesin söylemez,
  // çocuğu M20'nin üstündeki yazıya yollar (panel metni de "M20'nin üstündeki yazıya bak" der)
  const VM_GND = [['y_kablo_vm', 'VM (+, kırmızı) — M20 yazısına bak', 'kutup-arti'], ['y_kablo_gnd', 'GND (−)', 'kutup-eksi']];
  const VERI_TAMAM = !!(Y && Y.bicim === 'yel-veri-1' && Array.isArray(Y.ekranlar) && Y.ekranlar.length);

  // ------------------------------------------------------------------ durum
  const azMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const temaMq = window.matchMedia('(prefers-color-scheme: dark)');
  const kokEl = document.documentElement;
  const hareketSistem = () => (azMq.matches ? 'azalt' : 'tam');
  function hareketSaklanan() {
    try { const h = localStorage.getItem(HAREKET_ANAHTAR); return h === 'azalt' || h === 'tam' ? h : null; } catch (e) { return null; }
  }
  // index.html ilk boyamadan önce yazar; yazmadıysa (eski sayfa) burada
  if (kokEl.dataset.hareket !== 'azalt' && kokEl.dataset.hareket !== 'tam') kokEl.dataset.hareket = hareketSaklanan() || hareketSistem();
  let az = kokEl.dataset.hareket === 'azalt';
  let ekran = null;                  // o anki YEL.ekranlar öğesi
  let basladi = false;               // ilk ekran gösterildi (DOMContentLoaded)
  let hazir = false;                 // model kuruldu, gölgelendiriciler derlendi
  let modelVar = false;              // YEL_MODEL yüklendi ve sahne kuruldu
  let hazirVeri = null;              // 'hazir' olayının verisi (yayıldıysa)
  let r3 = null;                     // three nesneleri
  let sonKoyu = null;                // son yayılan tema
  const hatalar = [];
  const kayitlar = new Map();        // ekran kimliği → { ciz, birak, sahip }
  const dinleyiciler = {};           // olay adı → Set(fn)
  let simKol = null, simDers = null, simHesap = null;
  const rotor = { rpm: 0, aci: 0 };  // istenen rpm (işaretli), görsel açı (rad, sarılmaz)
  let vurguIstek = null;             // kalıcı vurgu isteği (ad listesi); null = ekranın varsayılanı
  let geciciIstek = null;            // { adlar, bitis (ms) }
  const olcum = (window.__olcum = { basla: performance.now(), kareler: 0 });

  // ------------------------------------------------------------------ hata kaydı ve olaylar
  function hata(m) {
    const s = String(m);
    hatalar.push(s);
    try { console.warn('[yel] ' + s); } catch (e) { /* konsol yok */ }
  }
  const hataGorulen = new Set();
  function hataBirKez(m) { if (!hataGorulen.has(m)) { hataGorulen.add(m); hata(m); } }
  const OLAYLAR = ['hazir', 'ekran', 'tema', 'az', 'boyut'];
  function cagir(fn, veri, ad) {
    try { fn(veri); } catch (e) { hata('olay ' + ad + ': dinleyici hatası: ' + ((e && e.message) || e)); }
  }
  function yay(ad, veri) {
    const s = dinleyiciler[ad];
    if (s) [...s].forEach((fn) => cagir(fn, Object.assign({}, veri), ad));
  }
  function olayOn(ad, fn) {
    if (OLAYLAR.indexOf(ad) < 0 || typeof fn !== 'function') {
      hata('olay.on: bilinmeyen olay ya da işlev değil: ' + ad);
      return () => {};
    }
    (dinleyiciler[ad] = dinleyiciler[ad] || new Set()).add(fn);
    // 'hazir' bir kez yayılır; sonradan kaydolan dinleyici de (eşzamansız) alır
    if (ad === 'hazir' && hazirVeri) {
      const v = Object.assign({}, hazirVeri);
      Promise.resolve().then(() => { if (dinleyiciler.hazir.has(fn)) cagir(fn, v, ad); });
    }
    return () => { dinleyiciler[ad].delete(fn); };
  }
  function hazirYay(model) {
    if (hazirVeri) return;
    hazirVeri = { model: !!model };
    yay('hazir', hazirVeri);
  }
  function anahtarDogru(k) {
    if (typeof k === 'string' && k.indexOf(ONEK) === 0) return true;
    hata('sakla: anahtar "' + ONEK + '" önekli değil: ' + k);
    return false;
  }
  const sakla = {
    al(k) { if (!anahtarDogru(k)) return null; try { return localStorage.getItem(k); } catch (e) { return null; } },
    yaz(k, v) {
      if (!anahtarDogru(k)) return;
      try { if (v === null || v === undefined) localStorage.removeItem(k); else localStorage.setItem(k, String(v)); }
      catch (e) { /* özel pencere: yok say */ }
    },
  };
  let duyuruZaman = 0;
  function duyur(m) {
    // aynı metin yeniden okunsun diye önce boşalt
    duyuruEl.textContent = '';
    clearTimeout(duyuruZaman);
    duyuruZaman = setTimeout(() => { duyuruEl.textContent = String(m == null ? '' : m); }, 40);
  }
  const kopya = (o) => (o == null ? null : JSON.parse(JSON.stringify(o)));

  // ------------------------------------------------------------------ yardımcılar
  const yumusak = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const kis = (x, a, b) => Math.min(b, Math.max(a, x));
  const eslesir = (ad, desen) => (desen.endsWith('*') ? ad.startsWith(desen.slice(0, -1)) : ad === desen);
  const herhangi = (ad, desenler) => desenler.some((d) => eslesir(ad, d));
  const cssDeger = (ad) => getComputedStyle(document.documentElement).getPropertyValue(ad).trim();
  const derece = Math.PI / 180;
  function el(etiket, sinif, yazi) {
    const e = document.createElement(etiket);
    if (sinif) e.className = sinif;
    if (yazi !== undefined && yazi !== null) e.textContent = yazi;
    return e;
  }
  // görünen yazı erişilebilir adın içinde olsun (WCAG 2.5.3): "✓" + "Bitti" → "✓ Bitti"
  function erisilebilirAd(gorunen, ad) {
    const g = String(gorunen || ''), a = String(ad || '');
    return a.toLocaleLowerCase('tr').indexOf(g.toLocaleLowerCase('tr')) >= 0 ? a : (g + ' ' + a).trim();
  }

  // ------------------------------------------------------------------ veri
  const EKRANLAR = (Y && Array.isArray(Y.ekranlar)) ? Y.ekranlar : [];
  const EKRAN = new Map(EKRANLAR.map((e) => [e.kimlik, e]));
  const ASAMALAR = (Y && Array.isArray(Y.asamalar)) ? Y.asamalar : [];
  const ASAMA = new Map(ASAMALAR.map((a) => [a.kimlik, a]));
  const ADIMLAR = (Y && Array.isArray(Y.adimlar)) ? Y.adimlar : [];
  const ADIM = new Map(ADIMLAR.map((a) => [a.no, a]));
  const ADIM_SAYISI = EKRANLAR.filter((e) => e.tur === 'adim').length;
  const SAHNE = (Y && Y.sahne) || {};
  const BILESENLER = Array.isArray(SAHNE.bilesenler) ? SAHNE.bilesenler : [];
  const KABLOLAR = Array.isArray(SAHNE.kablolar) ? SAHNE.kablolar : [];
  const AYRIK = Array.isArray(SAHNE.ayrik) ? SAHNE.ayrik : [];
  const ROTOR = SAHNE.rotor && Array.isArray(SAHNE.rotor.bilesenler) ? SAHNE.rotor : null;
  const BILESEN = new Map(BILESENLER.map((b) => [b.ad, b]));
  const KABLO = new Map(KABLOLAR.map((k) => [k.ad, k]));
  const ROTOR_ADLAR = new Set(ROTOR ? ROTOR.bilesenler : []);
  const ENVANTER = (Y && Array.isArray(Y.envanter)) ? Y.envanter : [];
  // vurgulanabilir adlar (veriden: vurgula() modelden bağımsız sayar)
  const SAHNE_ADLARI = BILESENLER.map((b) => ({ ad: b.ad, adim: b.adim })).concat(KABLOLAR.map((k) => ({ ad: k.ad, adim: k.adim })));
  const ENV_ADLARI = ENVANTER.filter((e) => e.modelde).map((e) => 'parca:' + e.parca);
  const ENV_EKRAN = { kimlik: '', tur: 'ders', sahne: 'envanter' };   // envanter ölçüsü için sanal ekran

  const adimEkrani = (e) => !!(e && e.tur === 'adim' && ADIM.has(e.no));
  const adimVerisi = (e) => (adimEkrani(e) ? ADIM.get(e.no) : null);
  const ekranIndeks = (k) => EKRANLAR.findIndex((e) => e.kimlik === k);
  const sahneGorunur = () => !!(ekran && ekran.sahne !== 'gizli' && r3 && r3.tuval.clientWidth > 0 && r3.tuval.clientHeight > 0);
  const yonEtiketliMi = (e) => !!(e && e.sahne === 'model');
  const donerMi = (e) => !az && !!e && (e.tur === 'giris' || e.tur === 'bitti');   // döner tabla

  // Veri tutarlılığı (üretici veri_uret.py denetler; burada yalnız kırılmayı önleyen birkaç denetim, hata → __sim.hatalar)
  function veriDenetle() {
    // P1, P2 (SOZLESME-ONERI): proje kimliği (veri.js ↔ index.html) ve metin kancaları
    if (PROJE_VERI !== null && !(typeof PROJE_VERI === 'string' && PROJE_DESEN.test(PROJE_VERI))) hata('veri: proje kimliği geçersiz: ' + String(PROJE_VERI));
    if (PROJE_HTML !== null && !PROJE_DESEN.test(PROJE_HTML)) hata('veri: index.html data-proje geçersiz: ' + PROJE_HTML);
    if (typeof PROJE_VERI === 'string' && PROJE_VERI !== PROJE_HTML) hata('veri: proje kimliği index.html ile uyuşmuyor: ' + PROJE_VERI + ' ≠ ' + PROJE_HTML);
    if (Y.metin !== undefined) {
      if (!Y.metin || typeof Y.metin !== 'object' || Array.isArray(Y.metin)) hata('veri: metin nesne değil');
      else Object.keys(Y.metin).forEach((a) => {
        if (METIN_ANAHTARLARI.indexOf(a) < 0) hata('veri: metin anahtarı bilinmiyor: ' + a);
        else if (typeof Y.metin[a] !== 'string' || !Y.metin[a]) hata('veri: metin.' + a + ' boş ya da düz metin değil');
      });
    }
    const SAHNELER = ['model', 'rotor', 'envanter', 'gizli'];
    EKRANLAR.forEach((e) => { if (SAHNELER.indexOf(e.sahne) < 0) hata('veri: ekran sahnesi bilinmiyor: ' + e.kimlik + ' ' + e.sahne); });
    if (!EKRANLAR.length || EKRANLAR[0].tur !== 'giris') hata('veri: ilk ekran giriş değil');
    KABLOLAR.forEach((k) => { if (BILESEN.has(k.ad)) hata('veri: kablo adı bileşen adıyla aynı: ' + k.ad); });
    ADIMLAR.forEach((a) => {
      const bek = BILESENLER.filter((b) => b.adim === a.no).map((b) => b.ad).sort().join();
      if ((a.yeni || []).slice().sort().join() !== bek) hata('veri: adım ' + a.no + ' yeni listesi bileşen adımlarıyla uyuşmuyor');
      const bekK = KABLOLAR.filter((k) => k.adim === a.no).map((k) => k.ad).sort().join();
      if ((a.kablolar || []).slice().sort().join() !== bekK) hata('veri: adım ' + a.no + ' kablo listesi uyuşmuyor');
      Object.keys(a.giris || {}).forEach((ad) => { if ((a.yeni || []).indexOf(ad) < 0) hata('veri: adım ' + a.no + ' giris yeni dışında: ' + ad); });
      // P7 (SOZLESME-ONERI): blok = yeni'nin tekrarsız alt kümesi (tek evrede kayan alt montaj)
      if (a.blok !== undefined) {
        if (!Array.isArray(a.blok)) hata('veri: adım ' + a.no + ' blok dizi değil');
        else a.blok.forEach((ad, i) => {
          if ((a.yeni || []).indexOf(ad) < 0) hata('veri: adım ' + a.no + ' blok yeni dışında: ' + ad);
          else if (a.blok.indexOf(ad) !== i) hata('veri: adım ' + a.no + ' blokta yinelenen ad: ' + ad);
        });
      }
    });
    AYRIK.forEach((g, i) => {
      const s = (g.adimlar || []).slice().sort((x, y) => x - y);
      const bitisik = s.every((n, j) => j === 0 || n === s[j - 1] + 1);
      if (!s.length || !bitisik || g.takilma_adimi !== s[s.length - 1] + 1) hata('veri: ayrık grup ' + i + ' adımları bitişik değil ya da takılma adımı sonraki değil (grup sıçrar)');
      (g.bilesenler || []).forEach((ad) => { if (!BILESEN.has(ad)) hata('veri: ayrık grupta bileşen yok: ' + ad); });
    });
    if (ROTOR) ROTOR.bilesenler.forEach((ad) => { if (!BILESEN.has(ad)) hata('veri: rotorda bileşen yok: ' + ad); });
  }

  // ------------------------------------------------------------------ adresler
  function hashtenEkran() {
    let h = location.hash.replace(/^#/, '');
    try { h = decodeURIComponent(h); } catch (e) { /* bozuk adres: olduğu gibi */ }
    return (h && EKRAN.get(h)) || EKRANLAR[0];     // '' ve bilinmeyen adres → giriş ('#giris' de giriş)
  }
  function sirayla(yon) {
    const i = ekranIndeks(ekran.kimlik);
    return EKRANLAR[kis(i + yon, 0, EKRANLAR.length - 1)];
  }
  function git(kimlik, odakla) {
    // ekranı hemen değiştir (art arda basılan tuşlar kaybolmasın), sonra adresi güncelle (geri tuşu çalışsın)
    const e = EKRAN.get(kimlik);
    if (!e) return false;
    if (!basladi) { location.hash = e.adres || ''; return true; }
    if (!ekran || e.kimlik !== ekran.kimlik) ekranGoster(e, !!odakla);
    const h = e.adres || '';
    if (!h) {
      if (location.hash) {
        try { history.pushState(null, '', location.pathname + location.search); } catch (x) { location.hash = ''; }
      }
    } else if (location.hash !== h) location.hash = h;
    return true;
  }

  // ------------------------------------------------------------------ ekran kayıtları (ders.js, kol.js; site'ninkiler)
  function ekranKaydet(kimlik, k) {
    if (!VERI_TAMAM) return false;     // §9 D: veri yokken ders.js/kol.js kayıtları asıl hatayı gömmesin (sessiz)
    const e = EKRAN.get(kimlik);
    if (!e) { hata('ekranKaydet: bilinmeyen ekran: ' + kimlik); return false; }
    if (kayitlar.has(kimlik)) { hata('ekranKaydet: ikinci kayıt yok sayıldı: ' + kimlik); return false; }
    if (!k || typeof k.ciz !== 'function') { hata('ekranKaydet: ciz işlevi yok: ' + kimlik); return false; }
    if (k.sahne !== undefined && k.sahne !== e.sahne) hata('ekranKaydet: sahne çelişkisi, veri kazanır: ' + kimlik + ' (' + k.sahne + ' ≠ ' + e.sahne + ')');
    kayitlar.set(kimlik, { ciz: k.ciz, birak: typeof k.birak === 'function' ? k.birak : null, sahip: 'dis' });
    if (basladi && ekran && ekran.kimlik === kimlik) panelCiz(ekran);   // sonradan kaydolan açık ekran yeniden çizilir
    return true;
  }
  function siteEkranlariniKaydet() {
    EKRANLAR.forEach((e) => {
      if (e.sahip !== 'site') return;
      if (e.tur === 'adim') kayitlar.set(e.kimlik, { ciz: adimPaneliCiz, birak: null, sahip: 'site' });
      else if (e.tur === 'giris') kayitlar.set(e.kimlik, { ciz: () => {}, birak: null, sahip: 'site' });   // giriş katmanı
    });
  }
  function panelBaslik(e) { const h = el('h2', null, e.ad); panel.appendChild(h); }
  function panelHata(e, m) {
    panelBaslik(e);
    panel.appendChild(el('p', 'panel-hata', m));
  }
  function panelCiz(e) {
    panel.replaceChildren();
    const k = kayitlar.get(e.kimlik);
    if (!k) {
      const dosya = e.sahip === 'kol' ? 'kol.js' : e.sahip === 'ders' ? 'ders.js' : 'site.js';
      panelHata(e, 'Bu ekranın içeriği yüklenemedi (' + dosya + ').');
      hataBirKez('ekran: kayıtsız: ' + e.kimlik + ' (' + dosya + ')');
      return;
    }
    try {
      k.ciz(panel, Y, { ekran: e, sahneUst });
    } catch (x) {
      panel.replaceChildren();
      panelHata(e, 'Bu ekran çizilemedi.');
      hata('ekran ' + e.kimlik + ': ciz hatası: ' + ((x && x.message) || x));
    }
  }

  // ------------------------------------------------------------------ adım paneli (site'nin kendi ekranları)
  function parcaYazilari(a) {
    // çip yazısı: KILAVUZ.md Parçalar satırının o parçası (veride parcalar[].yazi, birebir); yoksa alanlardan kurulur
    // yedek biçim ortak sözleşme (Ç, S10): "Ad × adet (numara)", numarasız parçada "Ad × adet"
    return (a.parcalar || []).map((x) => (typeof x.yazi === 'string' && x.yazi ? x.yazi
      : x.ad + ' × ' + x.adet + (x.parca ? ' (' + x.parca + ')' : '')));
  }
  // kapalı kutu (details): başlık düz metin, içerik yalnız *_html alanından (§3.0)
  function kutuHtml(baslik, html, sinif) {
    const d = document.createElement('details');
    if (sinif) d.className = sinif;
    d.appendChild(el('summary', null, baslik));
    d.appendChild(htmlBlok('icerik', html));
    return d;
  }
  function cip(yazi, adlar, sinif, baslik) {
    const li = document.createElement('li');
    const b = el('button', sinif, yazi);
    b.type = 'button';
    b.title = baslik || 'Sahnede göster';
    const goster = () => vurgula(adlar, { gecici_ms: CIP_SURE });
    b.addEventListener('click', goster);
    b.addEventListener('pointerenter', (ev) => { if (ev.pointerType === 'mouse') goster(); });
    li.appendChild(b);
    return li;
  }
  function htmlBlok(sinif, html) { const d = el('div', sinif); d.innerHTML = html; return d; }   // yalnız *_html alanları
  function adimPaneliCiz(p, Yv, ctx) {
    const e = ctx.ekran, a = ADIM.get(e.no);
    panelBaslik(e);
    if (!a) { p.appendChild(el('p', 'panel-hata', 'Bu adımın verisi yok.')); hata('veri: adım yok: ' + e.no); return; }
    // B2/İ7 (S9): Dikkat açık, başlığın hemen altında — parça çiplerinden ve talimattan ÖNCE (telefonda panel
    // kaydırılmadan görünsün; F2b adım 19 notu, F4 k2(b))
    if (a.dikkat_html) p.appendChild(htmlBlok('not dikkat', a.dikkat_html));
    const parcalar = a.parcalar || [], kablolar = (a.kablolar || []).filter((k) => KABLO.has(k));
    if (parcalar.length || kablolar.length || a.parcalar_ek) {
      const et = el('p', 'ust-etiket', 'Parçalar');
      et.id = 'parca-etiket';
      p.appendChild(et);
      if (parcalar.length || kablolar.length) {
        const ul = el('ul', 'parcalar');
        ul.setAttribute('aria-labelledby', 'parca-etiket');
        const yazilar = parcaYazilari(a);
        parcalar.forEach((x, i) => ul.appendChild(cip(yazilar[i], (x.bilesenler || []).slice())));
        // bu adımda takılan kablolar: tek çip (adlar veride kimlik; okunur ad envanterde, her kabloda yok). S10 kapanış
        // (inceleme N2/Y7): title'a iç kimlik yazılmaz (ekran okuyucu açıklama diye okur); öbür çiplerdeki gibi "Sahnede göster"
        if (kablolar.length) ul.appendChild(cip('Kablolar × ' + kablolar.length, kablolar, 'kablo-cip'));
        p.appendChild(ul);
      }
      // Parçalar satırının parça dışı kısmı (KILAVUZ.md: "Kablo: …", "yeni parça yok. …"), düz metin
      if (a.parcalar_ek) p.appendChild(el('p', 'parcalar-ek', a.parcalar_ek));
    }
    if (a.alt_grup) p.appendChild(el('p', 'alt-grup', a.alt_grup));
    if (a.talimat_html) p.appendChild(htmlBlok('talimat', a.talimat_html));
    if (a.kontrol_html || a.yanlis_html) {
      // kapalı kutu; adı içeriğinden (arac B2)
      const d = document.createElement('details');
      d.appendChild(el('summary', null, [a.kontrol_html ? 'Kontrol' : '', a.yanlis_html ? 'Yanlış takarsan' : ''].filter(Boolean).join(' · ')));
      const ic = el('div', 'icerik');
      if (a.kontrol_html) { if (a.yanlis_html) ic.appendChild(el('h3', null, 'Kontrol')); ic.appendChild(htmlBlok('', a.kontrol_html)); }
      if (a.yanlis_html) { if (a.kontrol_html) ic.appendChild(el('h3', null, 'Yanlış takarsan')); ic.appendChild(htmlBlok('', a.yanlis_html)); }
      d.appendChild(ic);
      p.appendChild(d);
    }
    // KILAVUZ.md "Kurarken dene" tablosunun bu adıma düşen satırları (veri_uret.py dağıtır)
    if (a.kurarken_dene_html) {
      p.appendChild(kutuHtml((Y.kilavuz && Y.kilavuz.kurarken_dene_baslik) || 'Kurarken dene', a.kurarken_dene_html, 'kurarken'));
    }
  }

  // ------------------------------------------------------------------ çubuklar, gezinti, görünüş düğmeleri
  function ortala(kap, b) {
    // dar ekranda çubuk yana kayar (site.css): o anki düğme ortaya gelsin
    if (!b || kap.hidden || kap.scrollWidth <= kap.clientWidth + 1) return;
    const sol = Math.max(0, b.offsetLeft - (kap.clientWidth - b.offsetWidth) / 2);
    if (kap.scrollTo) kap.scrollTo({ left: sol, behavior: az ? 'auto' : 'smooth' }); else kap.scrollLeft = sol;
  }
  function dugme(yazi, ad, tik) {
    const b = el('button', null, yazi);
    b.type = 'button';
    b.title = ad;
    b.setAttribute('aria-label', erisilebilirAd(yazi, ad));
    b.addEventListener('click', tik);
    return b;
  }
  function cubukKur() {
    cubuk.replaceChildren();
    ASAMALAR.forEach((a) => {
      const b = dugme(a.kisa_ad, a.ad, () => {
        // başka aşamaya geçince ilk ekranına; içindeyken yerinde kal
        if (!a.ekranlar || !a.ekranlar.length || a.ekranlar.indexOf(ekran.kimlik) >= 0) return;
        git(a.ekranlar[0]);
      });
      b.dataset.asama = a.kimlik;
      cubuk.appendChild(b);
    });
  }
  let altCubukAsama = null;
  function altCubukGuncelle() {
    const a = ekran.asama ? ASAMA.get(ekran.asama) : null;
    if (!a || !a.ekranlar || a.ekranlar.length < 2) {
      altCubuk.hidden = true;
      if (altCubukAsama) { altCubuk.replaceChildren(); altCubukAsama = null; }
      return;
    }
    if (altCubukAsama !== a.kimlik) {
      altCubuk.replaceChildren();
      a.ekranlar.forEach((k) => {
        const e = EKRAN.get(k);
        if (!e) return;
        const b = dugme(e.kisa_ad, e.ad, () => git(k));
        b.dataset.ekran = k;
        altCubuk.appendChild(b);
      });
      altCubukAsama = a.kimlik;
    }
    altCubuk.hidden = false;
    const i = [...altCubuk.children].findIndex((b) => b.dataset.ekran === ekran.kimlik);
    [...altCubuk.children].forEach((b, j) => {
      if (j === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.classList.toggle('gecti', j < i);
    });
    ortala(altCubuk, altCubuk.children[i]);
  }
  function cubukGuncelle() {
    const sira = ekran.asama ? ASAMALAR.findIndex((a) => a.kimlik === ekran.asama) : -1;
    [...cubuk.children].forEach((b, i) => {
      if (i === sira) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.classList.toggle('gecti', sira >= 0 && i < sira);
    });
    altCubukGuncelle();
    ortala(cubuk, cubuk.children[sira]);
  }
  function gezintiGuncelle() {
    const i = ekranIndeks(ekran.kimlik), son = EKRANLAR.length - 1;
    $('tekrar').hidden = !adimEkrani(ekran);              // B5: oynatılacak adım yoksa yok
    oncekiDugme.disabled = i <= 0;
    sonrakiDugme.disabled = i >= son;
    sonrakiDugme.style.visibility = i >= son ? 'hidden' : '';
    const sonraki = EKRANLAR[i + 1];
    sonrakiDugme.innerHTML = sonraki && sonraki.tur === 'bitti' ? 'Bitti <span aria-hidden="true">✓</span>'
      : 'Sonraki <span aria-hidden="true">→</span>';
    const baslik = (Y && Y.baslik) || '';
    sayac.textContent = adimEkrani(ekran) ? 'Adım ' + ekran.no + ' / ' + ADIM_SAYISI : ekran.tur === 'giris' ? '' : ekran.ad;
    // §3.4 (F5b K14): her ekranda tam ad + site adı, giriş dahil ("Giriş · Yel değirmeni"); F5a'nın kısa biçimi sözleşmeye çekildi
    document.title = ekran.ad + ' · ' + baslik;
    const a = adimVerisi(ekran);
    $('tuval').setAttribute('aria-label', a ? 'Adım ' + ekran.no + ' 3B görünümü: ' + a.baslik
      : ekran.sahne === 'envanter' ? 'Malzemeler, 3B' : ekran.sahne === 'rotor' ? baslik + ', 3B: kanatlar dönebilir' : baslik + ', 3B');
  }
  function ekranGorunus(e) {
    // adımın kamerası + (F5b eklerse) ek kameralar: [{ ad?, yon, cerceve }]
    const a = adimVerisi(e);
    if (!a) return [];
    return [{ ad: 'genel', yon: a.kamera && a.kamera.yon, cerceve: (a.kamera && a.kamera.cerceve) || 'gorunen' }]
      .concat(Array.isArray(a.ek_kameralar) ? a.ek_kameralar : []);
  }
  function gorunusDugmeleri() {
    gorunusKutusu.replaceChildren();
    if (!adimEkrani(ekran)) return;
    const gl = ekranGorunus(ekran);
    // B5: aynı kamera + kadrajı veren ikinci açı düğme olmaz; tek açı varsa hiç düğme yok
    const anahtar = (g) => JSON.stringify(g.yon) + '|' + JSON.stringify(g.cerceve);
    const secilen = gl.map((g, i) => i).filter((i) => gl.findIndex((g) => anahtar(g) === anahtar(gl[i])) === i);
    if (secilen.length < 2) return;
    secilen.forEach((i, j) => {
      const b = el('button', null, (gl[i] && gl[i].ad) || (j === 0 ? 'genel' : 'açı ' + (j + 1)));
      b.type = 'button';
      b.setAttribute('aria-pressed', j === 0 ? 'true' : 'false');
      b.addEventListener('click', () => {
        [...gorunusKutusu.children].forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
        if (r3 && hazir) { r3.gorunusNo = i; r3.oynadi = false; r3.odak = null; etiketKutusu(); kameraGit(kameraHedefi(ekran, i), false); }
      });
      gorunusKutusu.appendChild(b);
    });
  }
  function ipucuGuncelle() {
    const goster = adimEkrani(ekran) && !!r3 && hazir && !sakla.al(ONEK + 'ipucu');
    ipucu.hidden = !goster;
    // B9 (S9): dokunmatikte (pointer: coarse) parmak hareketleri; fareyle fare/klavye
    if (goster) ipucu.textContent = dokunmatik() ? 'Bir parmak: döndür · İki parmak: yakınlaştır ve kaydır'
      : 'Sürükle: döndür · Tekerlek: yakınlaştır · Sağ tık: kaydır · R: sıfırla';
  }
  function dokunmatik() {
    try { return window.matchMedia('(pointer: coarse)').matches; } catch (e) { return false; }
  }

  // ------------------------------------------------------------------ ekran değişimi (SOZLESME.md §5 sırası, MUST)
  const gorunurMu = (x) => x.isConnected && x.getClientRects().length > 0 && getComputedStyle(x).visibility !== 'hidden';
  // §9 O: ekran okuyucuya yeni ekran: adımda "Adım N / M: <adımın adı>", başka ekranda ekranın adı
  function ekranDuyurusu(e) {
    const a = adimVerisi(e);
    return a ? 'Adım ' + e.no + ' / ' + ADIM_SAYISI + ': ' + (a.baslik || '') : e.ad;
  }
  // §9 O: odak panelin başlığına (tabindex=-1); başlık yoksa panele; girişte Başla (kapalıysa giriş başlığı)
  function odakBasliga(e) {
    const odakla = (x) => { try { x.focus({ preventScroll: true }); } catch (h) { x.focus(); } };
    if (e.tur === 'giris') {
      const b = $('basla');
      if (!b.disabled) { odakla(b); return; }
      const g = $('giris-baslik');
      g.setAttribute('tabindex', '-1');
      odakla(g);
      return;
    }
    const h = panel.querySelector('h1, h2');
    if (h && gorunurMu(h)) {
      if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1');
      odakla(h);
    } else odakla(panel);
  }
  // odakla: ekran Sonraki/Önceki, ← →, adres (geri tuşu dahil) ile değişti → odak başlığa (§9 O). Değilse yalnız B7.
  function ekranGoster(e, odakla) {
    const odakOnce = document.activeElement;
    const onceki = ekran;
    // 1. eski ekranın birak()
    if (onceki) {
      const k = kayitlar.get(onceki.kimlik);
      if (k && k.birak) { try { k.birak(); } catch (x) { hata('ekran ' + onceki.kimlik + ': birak hatası: ' + ((x && x.message) || x)); } }
    }
    // 2. panel ve sahne üstü katman boşalır
    panel.replaceChildren();
    panel.scrollTop = 0;
    sahneUst.replaceChildren();
    ekran = e;
    vurguIstek = null;
    geciciIstek = null;
    if (e.sahne !== 'rotor') rotor.aci = 0;            // rotorsuz ekranda kanatlar tasarım duruşunda
    // 3. düzen öznitelikleri (site.css)
    uyg.dataset.ekran = e.kimlik;
    uyg.dataset.tur = e.tur;
    uyg.dataset.sahne = e.sahne;
    uyg.dataset.asama = e.asama || '';
    // 4. başlık, sayaç, belge başlığı, çubuklar
    ekranBaslik.textContent = e.ad;
    cubukGuncelle();
    gezintiGuncelle();
    gorunusDugmeleri();
    // 5–6. B1: düzen değişti; kamera/envanter kurulmadan ÖNCE tuvalin yeni boyu ve oranı (ResizeObserver ancak sonraki
    // karede gelir). Tam boyutla() değil: o, geçiş yokken kamerayı anında atar, ekranlar arası geçiş kaybolur.
    if (r3) { tuvalBoyu(); sahneEkran(true); }
    // 7. rotor yeni ekranın hızına (ciz değiştirebilir)
    rotorHizAyarla(e.rotor_rpm || 0);
    // 8. panel
    panelCiz(e);
    ipucuGuncelle();
    // 9. odak ve duyuru (ilk açılışta yok). §9 O: gezinti (Sonraki/Önceki, ← →, adres) → odak başlığa; B7: basılan düğme
    // yeni ekranda gizlendiyse ya da silindiyse de başlığa (girişte "Başla"ya). ciz kendi içinde odakladıysa dokunulmaz.
    if (onceki) {
      const ae = document.activeElement;
      const cizOdakladi = ae && ae !== panel && panel.contains(ae);
      if (!cizOdakladi && (odakla || (odakOnce && odakOnce !== document.body && !gorunurMu(odakOnce)))) odakBasliga(e);
      duyur(ekranDuyurusu(e));
    }
    // 10. olay
    yay('ekran', { kimlik: e.kimlik, onceki: onceki ? onceki.kimlik : null });
  }

  // ------------------------------------------------------------------ olaylar: düğmeler, adres, klavye, tema, hareket
  function olaylar() {
    $('giris-baslik').textContent = (Y && Y.baslik) || '';
    $('giris-cumle').textContent = (Y && Y.giris_cumle) || '';
    $('marka').textContent = (Y && Y.baslik) || $('marka').textContent;
    if (Y && Y.taslak) { $('taslak-rozet').hidden = false; $('giris-taslak').hidden = false; }
    $('basla').addEventListener('click', () => { if (EKRANLAR[1]) git(EKRANLAR[1].kimlik, true); });
    $('marka').addEventListener('click', (ev) => { ev.preventDefault(); git(EKRANLAR[0].kimlik); });
    oncekiDugme.addEventListener('click', () => git(sirayla(-1).kimlik, true));
    sonrakiDugme.addEventListener('click', () => git(sirayla(+1).kimlik, true));
    $('tekrar').addEventListener('click', () => { if (r3 && hazir && adimEkrani(ekran)) sahneEkran(false); });
    $('sifirla').addEventListener('click', kameraSifirla);
    $('tema').addEventListener('click', temaDegistir);
    const adrestenGit = () => { const e = hashtenEkran(); if (!ekran || e.kimlik !== ekran.kimlik) ekranGoster(e, true); };
    window.addEventListener('hashchange', adrestenGit);
    window.addEventListener('popstate', adrestenGit);
    document.addEventListener('keydown', (ev) => {
      // kendi tuşunu işleyen bileşen preventDefault çağırır; yazı alanları, kaydırıcı, radyo grubu ve
      // data-klavye="yerel" içindeyken ← → R sayfaya ait değildir (SOZLESME.md §9)
      if (ev.defaultPrevented || ev.altKey || ev.ctrlKey || ev.metaKey) return;
      const h = ev.target;
      if (h && h.nodeType === 1) {
        if (h.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(h.tagName)) return;
        if (h.closest && h.closest('[role="slider"],[role="radiogroup"],[data-klavye="yerel"]')) return;
      }
      if (ev.key === 'ArrowRight') { ev.preventDefault(); git(sirayla(+1).kimlik, true); }
      else if (ev.key === 'ArrowLeft') { ev.preventDefault(); git(sirayla(-1).kimlik, true); }
      else if (ev.key === 'r' || ev.key === 'R') { kameraSifirla(); }
    });
    // §9 H: sistem ayarı değişince yalnız kullanıcı seçim yapmadıysa (saklanan yoksa) izlenir
    const azDegisti = () => { if (!hareketSaklanan()) hareketUygula(hareketSistem()); };
    if (azMq.addEventListener) azMq.addEventListener('change', azDegisti); else if (azMq.addListener) azMq.addListener(azDegisti);
    $('hareket').addEventListener('click', () => {
      const yeni = az ? 'tam' : 'azalt';
      try { localStorage.setItem(HAREKET_ANAHTAR, yeni); } catch (e) { /* özel pencere: yalnız bu oturum */ }
      hareketUygula(yeni);
    });
    $('hareket').hidden = false;                       // S10: HTML'de gizli; tıklama bağlandı, artık görünür
    hareketDugmesi();
    const temaDegisti = () => { temaDugmesi(); if (r3) sahneRenkleri(); temaYay(); };
    if (temaMq.addEventListener) temaMq.addEventListener('change', temaDegisti); else if (temaMq.addListener) temaMq.addListener(temaDegisti);
    temaDugmesi();
    sonKoyu = temaKoyuMu();
  }
  // §9 H: kökte data-hareket = 'azalt' | 'tam'; değişince sahne canlı uygulanır, 'az' olayı (YELSITE) ve
  // window 'yel:hareket' { detail: { hareket } } yayılır
  function hareketUygula(h) {
    kokEl.dataset.hareket = h;
    const yeni = h === 'azalt', degisti = yeni !== az;
    az = yeni;
    hareketDugmesi();
    if (!degisti) return;
    if (r3) {
      r3.kontrol.enableDamping = !az;
      if (hazir) sahneEkran(false);                    // görünüş yerinde kalır; adım yeniden oynar ya da son hâle geçer
      else r3.kontrol.autoRotate = donerMi(ekran);
    }
    yay('az', { az });
    try { window.dispatchEvent(new CustomEvent('yel:hareket', { detail: { hareket: h } })); } catch (e) { /* eski tarayıcı */ }
    iste();
  }
  function hareketDugmesi() {
    const b = $('hareket');
    if (!b) return;
    b.setAttribute('aria-pressed', az ? 'false' : 'true');
    // P2 (SOZLESME-ONERI): "kanat" yel'e özgü → YEL.metin.hareket_kapali / hareket_acik
    b.title = az ? metinAl('hareket_kapali', 'Hareket kapalı: kanat dönmez, adımlar canlandırılmaz. Açmak için bas.')
      : metinAl('hareket_acik', 'Hareket açık: kanat döner, adımlar canlandırılır. Kapatmak için bas.');
    const c = b.querySelector('.kapali');
    if (c) c.style.display = az ? '' : 'none';
    // S10 Y2: görünür yazı (girişte ve geniş ekranda; site.css .dugme-yazi). S10/site: erişilebilir ad görünür yazıyla
    // aynı (WCAG 2.5.3 — görünen yazı adın içinde olmalı; sabit "Hareket" adı "Hareket kapalı" yazısını içermiyordu)
    const yazi = az ? 'Hareket kapalı' : 'Hareket açık';
    const y = b.querySelector('.dugme-yazi');
    if (y) y.textContent = yazi;
    b.setAttribute('aria-label', yazi);
  }
  const temaKoyuMu = () => (document.documentElement.dataset.theme || (temaMq.matches ? 'dark' : 'light')) === 'dark';
  // düğmenin adı "Koyu tema", durumu aria-pressed (seçilmiş ya da sistemden gelen tema)
  function temaDugmesi() { $('tema').setAttribute('aria-pressed', temaKoyuMu() ? 'true' : 'false'); }
  function temaYay() { const k = temaKoyuMu(); if (k !== sonKoyu) { sonKoyu = k; yay('tema', { koyu: k }); } }
  function temaDegistir() {
    const yeni = temaKoyuMu() ? 'light' : 'dark';
    document.documentElement.dataset.theme = yeni;
    sakla.yaz(ONEK + 'tema', yeni);
    temaDugmesi();
    if (r3) sahneRenkleri();
    temaYay();
  }

  // ================================================================== 3B
  function sahneKur() {
    const tuval = $('tuval');
    let renderer;
    try {
      renderer = new T.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance' });
    } catch (e) {
      durumYazi.textContent = 'Bu tarayıcıda 3B görünüm açılamadı (WebGL yok). Metinler yine de okunur.';
      hata('sahne: WebGL açılamadı');
      return null;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.NeutralToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.debug.checkShaderErrors = false;     // derleme günlüğünü okuma (yayın ayarı; derlemeyi bloklamaz)
    const sahne = new T.Scene();
    // Işık: gökyüzü/zemin + anahtar + dolgu. Ortam haritası (PMREM) bilerek yok (arac: ilk açılışa ≈ 0,8 sn ekliyordu).
    sahne.add(new T.HemisphereLight(0xffffff, 0x8a8f94, 2.2));
    const isik = new T.DirectionalLight(0xffffff, 2.0);
    isik.position.set(0.45, 1, 0.65);
    sahne.add(isik);
    const dolgu = new T.DirectionalLight(0xffffff, 0.7);
    dolgu.position.set(-0.6, 0.4, -0.7);
    sahne.add(dolgu);
    const kamera = new T.PerspectiveCamera(GORUS, 1, 4, 8000);
    kamera.position.set(400, 340, 460);
    const kontrol = new T.OrbitControls(kamera, tuval);
    kontrol.enableDamping = !az;
    kontrol.dampingFactor = 0.12;
    kontrol.minDistance = 70;
    kontrol.maxDistance = 2400;
    kontrol.zoomToCursor = true;
    kontrol.autoRotateSpeed = 0.7;
    kontrol.rotateSpeed = 0.8;
    // zemin: yumuşak temas gölgesi (doku dosyası yok, tuvalde çizilir); öbek başına bir tane: ana gövde + her ayrık grup
    const gt = document.createElement('canvas');
    gt.width = gt.height = 128;
    const gx = gt.getContext('2d');
    const gr = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(0,0,0,0.42)'); gr.addColorStop(0.5, 'rgba(0,0,0,0.2)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    gx.fillStyle = gr;
    gx.fillRect(0, 0, 128, 128);
    const gd = new T.CanvasTexture(gt);
    gd.colorSpace = T.SRGBColorSpace;
    const golgeGeo = new T.PlaneGeometry(1, 1);
    const golgeMalz = new T.MeshBasicMaterial({ map: gd, transparent: true, depthWrite: false, toneMapped: false });
    const golgeler = [];
    for (let i = 0; i <= AYRIK.length; i++) {
      const g = new T.Mesh(golgeGeo, golgeMalz);
      g.rotation.x = -Math.PI / 2;
      g.position.y = 0.05;
      g.renderOrder = -1;
      g.visible = false;
      sahne.add(g);
      golgeler.push(g);
    }
    const ortak = {
      uKalin: { value: CIZGI_PX }, uCoz: { value: new T.Vector2(1, 1) },
      uRenk: { value: new T.Vector3(VURGU_RENK[0], VURGU_RENK[1], VURGU_RENK[2]) }, uOpak: { value: 0 },
      sifir: { value: new T.Vector3() },                 // kablo olmayan parçaların kabuğunda uç kayması yok
    };
    return {
      renderer, sahne, kamera, kontrol, golge: golgeler[0], golgeler, ortak, tuval,
      M: null, kok: null, dugumler: [], kablolar: [], adla: new Map(), envAdla: new Map(), rotorDugumleri: [],
      geoOnbellek: new Map(), malzOnbellek: new Map(), kabukGeo: new Map(), kabukMalz: null,
      izler: null, anim: null, kamGecis: null, golgeGecis: null, vurgu: null, adimVurgu: null, oynadi: false,
      gorunusNo: 0, odak: null, sinir: null, etiketler: [], etiketKutu: null, yasak: null, envanter: null,
      tuvalW: 0, tuvalH: 0, rotorMerkez: new T.Vector3(), rotorEksen: new T.Vector3(0, 0, 1),
    };
  }
  function sahneRenkleri() {
    r3.renderer.setClearColor(new T.Color(cssDeger('--sahne') || '#e6ebee'), 1);
    r3.golge.material.opacity = temaKoyuMu() ? 0.9 : 0.75;
    solukRenkleri();                                     // P8 (SOZLESME-ONERI): soluk parçanın tonu temaya göre
    iste();
  }

  // ------------------------------------------------------------------ model: yel-model-1 → paylaşılan geometriler
  function b64Bayt(s) {
    const ikili = atob(s), n = ikili.length, u = new Uint8Array(n);
    for (let i = 0; i < n; i++) u[i] = ikili.charCodeAt(i);
    return u;
  }
  function dizi(s, Tur, alan) {
    // her base64 alanı kendi ArrayBuffer'ına (hizalama sorunu yok); bayt sırası little-endian varsayılır
    if (typeof s !== 'string') throw new Error(alan + ' yok');
    const u = b64Bayt(s);
    if (u.byteLength % Tur.BYTES_PER_ELEMENT) throw new Error(alan + ': bayt sayısı ' + u.byteLength);
    return new Tur(u.buffer, 0, u.byteLength / Tur.BYTES_PER_ELEMENT);
  }
  function agGeometri(parca, ag) {
    if (!ag || ag.bicim !== 'yel-ag-1') throw new Error('biçim yel-ag-1 değil');
    const konum = dizi(ag.konum, Float32Array, 'konum');
    const normal = dizi(ag.normal, Int8Array, 'normal');
    const indis = dizi(ag.indis, ag.indis_tur === 'u32' ? Uint32Array : Uint16Array, 'indis');
    const kose = konum.length / 3;
    if (konum.length % 3 || normal.length !== konum.length) throw new Error('konum/normal boyu tutmuyor');
    if (indis.length !== 3 * ag.ucgen) throw new Error('indis sayısı 3 · üçgen değil');
    for (let i = 0; i < indis.length; i++) if (indis[i] >= kose) throw new Error('indis köşe dışında');
    const gruplar = Array.isArray(ag.gruplar) && ag.gruplar.length ? ag.gruplar : [{ bas: 0, say: indis.length, renk: 'ana' }];
    let b = 0;
    gruplar.forEach((g) => { if (g.bas !== b) throw new Error('gruplar boşluklu'); b += g.say; });
    if (b !== indis.length) throw new Error('gruplar indisleri kapsamıyor');
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(konum, 3));
    geo.setAttribute('normal', new T.BufferAttribute(normal, 3, true));
    if (ag.uv) geo.setAttribute('uv', new T.BufferAttribute(dizi(ag.uv, Uint16Array, 'uv'), 2, true));   // dokulu parça (Deneyap kart)
    geo.setIndex(new T.BufferAttribute(indis, 1));
    gruplar.forEach((g, i) => geo.addGroup(g.bas, g.say, i));
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    if (ag.bbox && ag.bbox.min && ag.bbox.max) {
      const k = geo.boundingBox, f = Math.max(...[0, 1, 2].map((i) => Math.max(Math.abs(k.min.getComponent(i) - ag.bbox.min[i]), Math.abs(k.max.getComponent(i) - ag.bbox.max[i]))));
      if (f > 0.01) hata('model: ' + parca + ': kutu farkı ' + f.toFixed(3) + ' mm');
    }
    let kenar = null;
    if (KENAR && ag.kenar) {
      try {
        const k = dizi(ag.kenar, Float32Array, 'kenar');
        if (k.length % 6) throw new Error('kenar dizisi çizgi parçası değil');
        kenar = new T.BufferGeometry();
        kenar.setAttribute('position', new T.BufferAttribute(k, 3));
        kenar.computeBoundingSphere();
      } catch (x) { hata('model: ' + parca + ': ' + x.message); kenar = null; }
    }
    return { geo, kenar, renkler: gruplar.map((g) => (g.puruz === undefined ? g.renk || 'ana' : { g, doku: ag.doku || {} })), yerTutucu: false };
  }
  function yerTutucu(bb) {
    // bbox biliniyorsa o boyda kutu, yoksa 8 mm küp (SOZLESME.md §2)
    let geo;
    if (bb && bb.min && bb.max) {
      geo = new T.BoxGeometry(Math.max(1, bb.max[0] - bb.min[0]), Math.max(1, bb.max[1] - bb.min[1]), Math.max(1, bb.max[2] - bb.min[2]));
      geo.translate((bb.min[0] + bb.max[0]) / 2, (bb.min[1] + bb.max[1]) / 2, (bb.min[2] + bb.max[2]) / 2);
    } else geo = new T.BoxGeometry(8, 8, 8);
    geo.clearGroups();
    geo.addGroup(0, geo.index.count, 0);
    geo.computeBoundingBox();
    return { geo, kenar: null, renkler: ['ana'], yerTutucu: true };
  }
  function geoAl(parca) {
    const c = r3.geoOnbellek;
    if (c.has(parca)) return c.get(parca);
    const ag = r3.M.parcalar ? r3.M.parcalar[parca] : null;
    let g = null;
    if (!ag) hata('model: parça yok: ' + parca);
    else { try { g = agGeometri(parca, ag); } catch (x) { hata('model: ' + parca + ': ' + x.message); } }
    if (!g) { g = yerTutucu(ag && ag.bbox); modelSorun.parca.add(parca); }
    c.set(parca, g);
    return g;
  }
  function dokulu(d, ad) {
    // parçanın kendi resmi (base64 webp, model.js içinde): yüklenince sahne yeniden çizilir
    const c = r3.malzOnbellek, k = 'd' + ad;
    if (!d[ad]) return null;
    if (!c.has(k)) {
      const t = new T.TextureLoader().load('data:image/webp;base64,' + d[ad], iste);
      t.flipY = false; t.anisotropy = 8; if (!/_normal$/.test(ad)) t.colorSpace = T.SRGBColorSpace;
      c.set(k, t);
    }
    return c.get(k);
  }
  function gercekMalzeme(o) {
    // gerçekçi kart: grubun kendi metalliği, pürüzü ve dokusu (ortak-duzen/kart_gecir.py)
    const g = o.g, c = r3.malzOnbellek, k = 'g' + [g.renk, g.metal, g.puruz, g.doku || ''].join();
    if (!c.has(k)) {
      c.set(k, new T.MeshStandardMaterial({ color: new T.Color(g.renk), roughness: g.puruz, metalness: g.metal,
        map: g.doku ? dokulu(o.doku, g.doku) : null, normalMap: g.doku ? dokulu(o.doku, g.doku + '_normal') : null }));
    }
    return c.get(k);
  }
  function malzeme(hex) {
    if (typeof hex === 'object') return gercekMalzeme(hex);
    // renk başına bir malzeme; kenar çizgileri yüzeyin önünde kalsın diye yüzler biraz geri itilir
    const c = r3.malzOnbellek, k = 'm' + hex;
    if (!c.has(k)) {
      c.set(k, new T.MeshStandardMaterial({ color: new T.Color(hex), roughness: 0.55, metalness: 0,
        polygonOffset: KENAR, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
    }
    return c.get(k);
  }
  function kenarMalzemesi(hex) {
    // LDraw geleneği: kenar koyu gri (#333333), siyaha yakın parçada açık gri (#595959)
    const r = new T.Color(hex), lum = 0.2126 * r.r + 0.7152 * r.g + 0.0722 * r.b;
    const renk = lum < 0.03 ? '#595959' : '#333333', c = r3.malzOnbellek, k = 'k' + renk;
    if (!c.has(k)) c.set(k, new T.LineBasicMaterial({ color: new T.Color(renk) }));
    return c.get(k);
  }
  function ornekKur(parca, renkHex) {
    // bir örnek: Mesh (paylaşılan geometri, renk başına malzeme) + isteğe bağlı kenar çizgileri
    const g = geoAl(parca);
    const mats = g.renkler.map((r) => malzeme(r === 'ana' ? renkHex : r));
    const mesh = new T.Mesh(g.geo, mats);
    const kenar = g.kenar ? new T.LineSegments(g.kenar, kenarMalzemesi(renkHex)) : null;
    if (kenar) kenar.raycast = () => {};
    return { mesh, kenar, g };
  }

  // §9 D (Ç4): model eski (md5 farkı / md5 yok) ya da eksik (parça ağı yok/bozuk, kablo kurulamadı) → görünür uyarı
  const modelSorun = { eski: false, parca: new Set(), kablo: 0 };
  const YAZILI = ' ' + metinAl('yazili', 'Adımları paneldeki yazıdan izle ve öğretmenine haber ver.');   // P2 (SOZLESME-ONERI)
  function modelUyarisi() {
    const u = $('sahne-uyari');
    if (!u) return;
    const eksik = modelSorun.parca.size + modelSorun.kablo;
    let m = '';
    if (modelSorun.eski) m = '3B model bu sayfanın sürümüyle uyuşmuyor: bazı parçalar yanlış yerde ya da eksik görünebilir.';
    if (eksik) m += (m ? ' ' : '') + '3B modelde ' + eksik + ' parça çizilemedi' + (modelSorun.parca.size ? ' (düz kutu olarak görünür).' : '.');
    u.hidden = !m;
    u.textContent = m ? m + YAZILI : '';
  }
  function modelYukle() {
    const M = window.YEL_MODEL;
    const t0 = performance.now();
    if (!M || typeof M !== 'object') { modelYok('model/model.js yüklenemedi (window.YEL_MODEL yok)'); return; }
    if (M.bicim !== 'yel-model-1') { modelYok('YEL_MODEL biçimi yel-model-1 değil: ' + M.bicim); return; }
    try {
      modelKur(M);
      olcum.modelKur = performance.now() - t0;
    } catch (x) {
      durumGoster('3B model kurulamadı (model/model.js bozuk).' + YAZILI);
      hata('model: kurulamadı: ' + ((x && x.message) || x));
      hazirYay(false);
    }
  }
  // S10 (kod Y2): WebGL bağlamı kayıpken kayıp mesajı ekranda kalır; yeni durum yazısı geri gelişte konsun diye
  // kayipOnce'ye yazılır (yoksa geri gelişte kayıptan önceki "Model yükleniyor…" kalıcı kalıyordu)
  function durumGoster(yazi) {
    if (r3 && r3.kayip && kayipOnce) { kayipOnce = { hidden: false, yazi }; return; }
    durumYazi.hidden = false;
    durumYazi.textContent = yazi;
  }
  function modelYok(neden) {
    durumGoster('3B model açılamadı (model/model.js yok ya da bozuk).' + YAZILI);
    hata('model: ' + neden);
    hazirYay(false);
  }

  function modelKur(M) {
    r3.M = M;
    const md5v = Y.kaynak && Y.kaynak.tasarim && Y.kaynak.tasarim.md5, md5m = M.kaynak && M.kaynak.tasarim_md5;
    if (!md5m) { hata('model: YEL_MODEL.kaynak.tasarim_md5 yok'); modelSorun.eski = true; }
    else if (md5v && md5v !== md5m) { hata('model: tasarim md5 farklı (veri ' + md5v + ', model ' + md5m + ')'); modelSorun.eski = true; }
    const kok = new T.Group();
    kok.name = 'yel';
    r3.sahne.add(kok);
    r3.kok = kok;
    // bileşen örnekleri: Group (konum, Euler XYZ derece) + paylaşılan geometrili Mesh
    BILESENLER.forEach((b) => {
      const grp = new T.Group();
      grp.name = b.ad;
      grp.position.set(b.konum[0], b.konum[1], b.konum[2]);
      const dn = b.donus || [0, 0, 0];
      grp.rotation.set(dn[0] * derece, dn[1] * derece, dn[2] * derece, 'XYZ');
      const o = ornekKur(b.parca, b.renk_hex);
      grp.add(o.mesh);
      if (o.kenar) grp.add(o.kenar);
      kok.add(grp);
      if (b.renk_ldraw !== null && b.renk_ldraw !== undefined && M.renkler) {
        const r = M.renkler[String(b.renk_ldraw)];
        if (!r) hataBirKez('model: renk kodu renkler içinde yok: ' + b.renk_ldraw);
        else if (String(r).toUpperCase() !== String(b.renk_hex).toUpperCase()) hataBirKez('model: renk farkı: LDraw ' + b.renk_ldraw + ' ' + r + ' ≠ ' + b.renk_hex);
      }
      const d = { ad: b.ad, tur: 'bilesen', nesne: grp, mesh: o.mesh, kenar: o.kenar, adim: b.adim, parca: b.parca, rotor: ROTOR_ADLAR.has(b.ad),
        taban: grp.position.clone(), tabanQ: grp.quaternion.clone(), kutu: null, kabuk: null, soluk: false, asilMalz: null };
      r3.dugumler.push(d);
      r3.adla.set(b.ad, d);
    });
    kok.updateMatrixWorld(true);
    r3.dugumler.forEach((d) => { d.kutu = new T.Box3().setFromObject(d.mesh); });
    // kablolar: yol noktalarından tüp; aS (yol üstündeki konum, 0 = uc0, 1 = uc1) = uv.x
    KABLOLAR.forEach((k) => {
      try { kabloKur(k); } catch (x) { hata('model: kablo ' + k.ad + ': ' + ((x && x.message) || x)); modelSorun.kablo++; }
    });
    r3.kablolar.forEach((d) => {
      d.ucParca = [d.veri.uc0, d.veri.uc1].map((u) => (u && u.bilesen ? r3.adla.get(u.bilesen) || null : null));
    });
    if (ROTOR) {
      r3.rotorDugumleri = r3.dugumler.filter((d) => d.rotor);
      r3.rotorMerkez.set(ROTOR.merkez[0], ROTOR.merkez[1], ROTOR.merkez[2]);
      r3.rotorEksen.set(ROTOR.eksen[0], ROTOR.eksen[1], ROTOR.eksen[2]).normalize();
    }
    r3.kabukMalz = kabukMalzemesi(null);
    envanterKur();
    modelUyarisi();
    olcum.modelHazir = performance.now() - olcum.basla;
    modelVar = true;
    let ilkOldu = false;
    const ilk = () => {
      if (ilkOldu) return;
      ilkOldu = true;
      hazir = true;
      if (r3.kayip && kayipOnce) kayipOnce.hidden = true; else durumYazi.hidden = true;
      sahneRenkleri();
      tuvalBoyu();
      if (ekran) sahneEkran(true, true);               // ilk ekranda kamera anında yerinde, geçiş yok
      ipucuGuncelle();
      requestAnimationFrame(() => { olcum.ilkKare = performance.now() - olcum.basla; hazirYay(true); });
    };
    // gölgelendiricileri önceden derle (KHR_parallel_shader_compile varsa beklemeden); takılırsa 4 sn sonra yine aç
    const p = r3.renderer.compileAsync ? r3.renderer.compileAsync(r3.sahne, r3.kamera) : null;
    if (p && p.then) { p.then(ilk, ilk); setTimeout(ilk, 4000); } else ilk();
  }

  // ------------------------------------------------------------------ kablolar: tüp + çizilme + uç kayması
  // Köşe gölgelendiricisi: aS yol üstündeki konum (0 = uc0, 1 = uc1). Uçlar takılı oldukları parçanın kaymasıyla
  // birlikte kayar (arac "UC" / B8): kayma uc0'ınkinden uc1'inkine yumuşak geçer; parçalar yerindeyken ikisi de 0.
  const KABLO_KAY_GLSL = 'uniform vec3 uKay0;\nuniform vec3 uKay1;\n' +
    'vec3 kabloKay(float a) { return mix(uKay0, uKay1, smoothstep(0.0, 1.0, a)); }\n';
  function kabloKur(k) {
    const P = (k.yol || []).map((p) => new T.Vector3(p[0], p[1], p[2]));
    if (P.length < 2) throw new Error('yol 2 noktadan kısa');
    // tasarım yolu ≤ 12 mm parçalı kırık çizgi; centripetal Catmull-Rom köşede taşmaz
    const egri = new T.CatmullRomCurve3(P, false, 'centripetal');
    const L = egri.getLength();
    const geo = new T.TubeGeometry(egri, Math.max(8, Math.min(600, Math.ceil(L / 1.2))), Math.max(0.3, (k.cap_mm || 1.5) / 2), 8, false);
    const uv = geo.attributes.uv, a = new Float32Array(uv.count);
    for (let i = 0; i < uv.count; i++) a[i] = uv.getX(i);
    geo.setAttribute('aS', new T.BufferAttribute(a, 1));
    geo.computeBoundingBox();
    const d = { ad: k.ad, tur: 'kablo', veri: k, adim: k.adim, nesne: null, mesh: null, taban: new T.Vector3(), tabanQ: new T.Quaternion(),
      acikUni: { value: 1 }, kay0: { value: new T.Vector3() }, kay1: { value: new T.Vector3() }, ucParca: [null, null],
      kutu: geo.boundingBox.clone(), kabuk: null, soluk: false };
    const m = new T.MeshStandardMaterial({ color: new T.Color(k.renk || '#202020'), roughness: 0.6, metalness: 0 });
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uAcik = d.acikUni;
      sh.uniforms.uKay0 = d.kay0;
      sh.uniforms.uKay1 = d.kay1;
      sh.vertexShader = 'attribute float aS;\nvarying float vS;\n' + KABLO_KAY_GLSL + sh.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n\tvS = aS;\n\ttransformed += kabloKay(aS);');
      sh.fragmentShader = 'uniform float uAcik;\nvarying float vS;\n' + sh.fragmentShader.replace('#include <clipping_planes_fragment>',
        '#include <clipping_planes_fragment>\n\tif (vS > uAcik) discard;');
    };
    m.customProgramCacheKey = () => 'yel-kablo-acik-kay';
    const mesh = new T.Mesh(geo, m);
    mesh.name = k.ad;
    mesh.frustumCulled = false;                          // kayan uç, ağın sabit sınır küresinin dışına çıkabilir
    r3.kok.add(mesh);
    d.nesne = d.mesh = mesh;
    r3.kablolar.push(d);
    r3.adla.set(k.ad, d);
  }
  function kabloUclari(d) {
    // uç, takılı olduğu parçanın tasarım yerinden o anki kayması kadar kayar (ayrık ofset ve KY dahil)
    for (let j = 0; j < 2; j++) {
      const p = d.ucParca[j], u = j ? d.kay1 : d.kay0;
      if (p) u.value.copy(p.nesne.position).sub(p.taban); else u.value.set(0, 0, 0);
    }
  }

  // ------------------------------------------------------------------ dış çizgi: ters kabuk, ekran pikseli kalınlıkta
  function kabukMalzemesi(kablo) {
    // kablo: kablo düğümü (çizilme ve uç kayması kablonunkiyle aynı) ya da null (bütün öbür parçalar, ortak malzeme)
    const o = r3.ortak;
    return new T.ShaderMaterial({
      uniforms: { uKalin: o.uKalin, uCoz: o.uCoz, uRenk: o.uRenk, uOpak: o.uOpak, uAcik: kablo ? kablo.acikUni : { value: 2 },
        uKay0: kablo ? kablo.kay0 : o.sifir, uKay1: kablo ? kablo.kay1 : o.sifir },
      vertexShader: [
        'attribute float aS; varying float vS; uniform float uKalin; uniform vec2 uCoz;',
        KABLO_KAY_GLSL,
        'void main() {',
        '  vS = aS;',
        '  vec3 yer = position + kabloKay(aS);',
        '  vec4 p = projectionMatrix * modelViewMatrix * vec4(yer, 1.0);',
        '  vec4 q = projectionMatrix * modelViewMatrix * vec4(yer + normal * 0.5, 1.0);',
        '  vec2 d = q.xy / q.w - p.xy / p.w; float l = length(d * uCoz);',
        '  d = l > 1e-6 ? d * uCoz / l : vec2(0.0);',
        '  p.xy += d * uKalin * 2.0 / uCoz * p.w;',
        '  gl_Position = p;',
        '}'].join('\n'),
      fragmentShader: [
        'uniform vec3 uRenk; uniform float uOpak; uniform float uAcik; varying float vS;',
        'void main() { if (vS > uAcik) discard; gl_FragColor = vec4(uRenk, uOpak); }'].join('\n'),
      side: T.BackSide, transparent: true, depthWrite: false,
    });
  }
  function kabukGeometrisi(g) {
    let h = r3.kabukGeo.get(g.uuid);
    if (h) return h;
    const c = new T.BufferGeometry();
    c.setAttribute('position', g.attributes.position);
    if (g.attributes.aS) c.setAttribute('aS', g.attributes.aS);
    if (g.index) c.setIndex(g.index);
    h = T.BufferGeometryUtils.mergeVertices(c, 1e-3);
    h.computeVertexNormals();
    r3.kabukGeo.set(g.uuid, h);                        // paylaşılan geometri: kabuk da bir kez kurulur
    return h;
  }
  function kabukHazirla(d) {
    if (d.kabuk) return d.kabuk;
    d.kabuk = [];
    const malz = d.acikUni ? kabukMalzemesi(d) : r3.kabukMalz;
    const meshler = [];
    d.nesne.traverse((m) => { if (m.isMesh && !m.userData.kabuk) meshler.push(m); });
    meshler.forEach((m) => {
      const k = new T.Mesh(kabukGeometrisi(m.geometry), malz);
      k.userData.kabuk = true;
      k.visible = false;
      k.renderOrder = 2;
      k.raycast = () => {};
      if (d.acikUni) k.frustumCulled = false;
      d.kabuk.push(k);
      m.add(k);
    });
    return d.kabuk;
  }
  function vurguTemizle() {
    if (r3 && r3.vurgu) r3.vurgu.dugumler.forEach((d) => d.kabuk && d.kabuk.forEach((k) => (k.visible = false)));
    if (r3) r3.vurgu = null;
  }
  function vurguBaslat(dugumler, bas, bitis) {
    vurguTemizle();
    if (!dugumler.length) return;
    dugumler.forEach((d) => kabukHazirla(d).forEach((k) => (k.visible = true)));
    r3.vurgu = { dugumler, bas, bitis };
    iste();
  }
  function vurguKare(zaman) {
    // Kalıcı vurgu (bitis = Infinity) ekran değişene ya da yeni çağrıya dek kalır (B9). Geçici vurgu (çip, gecici_ms)
    // sönünce ekranın kalıcı vurgusu geri gelir.
    const v = r3.vurgu;
    if (!v) return false;
    const t = (zaman - v.bas) / 1000, son = (zaman - v.bitis) / 1000;
    let o;
    if (az) o = son < 0 ? 1 : 0;
    else o = son < 0 ? kis(t / 0.15, 0, 1) : 1 - kis(son / VURGU_SON, 0, 1);
    r3.ortak.uOpak.value = o;
    if (o <= 0 && son >= 0) {
      vurguTemizle();
      geciciIstek = null;
      if (r3.adimVurgu) vurguBaslat(r3.adimVurgu, zaman, Infinity);
      return true;
    }
    // kalıcı vurgu tam açılınca kare istemez (boşta çizim yok); geçici vurgu sönene kadar ister
    return isFinite(v.bitis) || (!az && t < 0.15);
  }
  // o ekranda vurgulanabilir adlar (veriden): adım N'de adim ≤ N olan bileşen ve kablolar; model/rotor'da hepsi;
  // envanterde 'parca:<no>'; sahnesiz ekranda hiçbiri
  function ekranAdlari(e) {
    if (!e || e.sahne === 'gizli') return [];
    if (e.sahne === 'envanter') return ENV_ADLARI;
    const n = adimEkrani(e) ? e.no : Infinity;
    return SAHNE_ADLARI.filter((x) => x.adim <= n).map((x) => x.ad);
  }
  function eslesenAdlar(adlar, e) {
    const d = [].concat(adlar).filter((x) => x !== null && x !== undefined).map(String);
    return ekranAdlari(e).filter((ad) => herhangi(ad, d));
  }
  function varsayilanAdlar(e) {
    const a = adimVerisi(e);
    if (!a) return [];
    // §9 S: soluk çizilen ("Dene'de takılır") parçalar adımın kalıcı vurgusuna girmez (turuncu çizgi "tak" der)
    const s = solukListesi(e);
    return (a.yeni || []).concat((a.kablolar || []).filter((k) => KABLO.has(k))).filter((ad) => s.indexOf(ad) < 0);
  }
  // §9 S: YEL.adimlar[i].soluk — yalnız o adımın ekranında soluk; sonraki ekranlarda (Dene dahil) tam görünür
  function solukListesi(e) {
    const a = adimVerisi(e);
    return a && Array.isArray(a.soluk) ? a.soluk.filter((ad) => BILESEN.has(ad) || KABLO.has(ad)) : [];
  }
  const solukMalzOnbellek = new Map();
  // P8 (SOZLESME-ONERI): koyu temada soluk parça açık tonla çizilir: koyu kablo (#3A3A3A) %30 opaklıkla koyu sahne
  // zemininde (#363b41) seçilmiyordu. Renk, asıl renkten beyaza SOLUK_KOYU_ACIK oranında karışır (doğrusal renk
  // uzayında); opaklık aynı (≤ 0,35). Açık temada asıl renk kalır. Tema değişince solukRenkleri() (sahneRenkleri).
  const SOLUK_KOYU_ACIK = 0.7;
  function solukRenk(asil, hedef) {
    hedef.copy(asil);
    if (temaKoyuMu()) {
      const k = SOLUK_KOYU_ACIK;
      hedef.r += (1 - hedef.r) * k; hedef.g += (1 - hedef.g) * k; hedef.b += (1 - hedef.b) * k;
    }
    return hedef;
  }
  function solukMalzeme(m) {
    if (!solukMalzOnbellek.has(m)) {
      const c = m.clone();
      c.transparent = true;
      c.opacity = SOLUK_OPAK;
      c.depthWrite = false;
      if (c.color && m.color) c.userData.asilRenk = m.color.clone();
      solukMalzOnbellek.set(m, c);
    }
    const c = solukMalzOnbellek.get(m);
    if (c.userData.asilRenk) solukRenk(c.userData.asilRenk, c.color);
    return c;
  }
  function solukRenkleri() {
    if (!r3) return;
    r3.kablolar.forEach((d) => { if (d.soluk && d.asilRenk) solukRenk(d.asilRenk, d.mesh.material.color); });
    solukMalzOnbellek.forEach((c) => { if (c.userData.asilRenk) solukRenk(c.userData.asilRenk, c.color); });
  }
  function solukUygula(adlar) {
    if (!r3 || !modelVar) return;
    r3.dugumler.concat(r3.kablolar).forEach((d) => {
      const ol = adlar.indexOf(d.ad) >= 0;
      if (!!d.soluk === ol) return;
      d.soluk = ol;
      if (d.tur === 'kablo') {
        const m = d.mesh.material;            // kablonun kendi malzemesi (paylaşılmaz)
        m.transparent = ol;
        m.opacity = ol ? SOLUK_OPAK : 1;
        m.depthWrite = !ol;
        // P8 (SOZLESME-ONERI): koyu temada açık ton; soluk bitince asıl renk
        if (ol) { d.asilRenk = m.color.clone(); solukRenk(d.asilRenk, m.color); }
        else if (d.asilRenk) { m.color.copy(d.asilRenk); d.asilRenk = null; }
        m.needsUpdate = true;
      } else {
        if (ol) { d.asilMalz = d.mesh.material; d.mesh.material = [].concat(d.asilMalz).map(solukMalzeme); }
        else if (d.asilMalz) { d.mesh.material = d.asilMalz; d.asilMalz = null; }
        if (d.kenar) d.kenar.visible = !ol;
      }
    });
  }
  function dugumlerAdla(adlar) {
    if (!r3) return [];
    return adlar.map((ad) => r3.adla.get(ad) || r3.envAdla.get(ad)).filter(Boolean);
  }
  function vurguUygula() {
    if (!r3 || !hazir || !ekran) return;
    const kalici = dugumlerAdla(vurguIstek || varsayilanAdlar(ekran));
    r3.adimVurgu = kalici.length ? kalici : null;
    const simdi = performance.now();
    if (geciciIstek && geciciIstek.bitis > simdi) vurguBaslat(dugumlerAdla(geciciIstek.adlar), simdi, geciciIstek.bitis);
    else {
      geciciIstek = null;
      if (kalici.length) vurguBaslat(kalici, simdi, Infinity); else vurguTemizle();
    }
    iste();
  }
  function vurgula(adlar, sec) {
    const ms = sec && +sec.gecici_ms > 0 ? +sec.gecici_ms : 0;
    if (adlar === null || adlar === undefined || (Array.isArray(adlar) && !adlar.length)) {
      vurguIstek = null;
      geciciIstek = null;
      vurguUygula();
      return varsayilanAdlar(ekran).length;
    }
    const liste = [].concat(adlar).map(String);
    const ad = eslesenAdlar(liste, ekran);
    if (!ad.length) { hata('vurgula: eşleşme yok: ' + liste.join(', ')); return 0; }
    if (ms) geciciIstek = { adlar: ad, bitis: performance.now() + ms };
    else { vurguIstek = ad; geciciIstek = null; }
    vurguUygula();
    return ad.length;
  }

  // ------------------------------------------------------------------ envanter (Malzemeler: her parçadan bir örnek)
  function kisaAd(ad) { return String(ad || '').split(' (')[0]; }   // etiket: adın parantezden önceki kısmı
  function envanterKur() {
    const grup = new T.Group();
    grup.name = 'envanter';
    grup.visible = false;
    const ogeler = [];
    // etiketin ekrandaki eni (px; site.css .etiket3b: 12 px, yanlarda 2 px): dizilişte aralık buna göre (B6)
    const olc = document.createElement('canvas').getContext('2d');
    olc.font = '12px ' + getComputedStyle(document.body).fontFamily;
    const _q1 = new T.Quaternion(), _q2 = new T.Quaternion(), X = new T.Vector3(1, 0, 0), Yk = new T.Vector3(0, 1, 0), Z = new T.Vector3(0, 0, 1);
    ENVANTER.forEach((e) => {
      if (!e.modelde) return;
      const o = ornekKur(e.parca, e.renk_hex);
      const ic = new T.Group();
      ic.add(o.mesh);
      if (o.kenar) ic.add(o.kenar);
      // yatır: en ince boyut belirgin biçimde inceyse (en kalının yarısından az) yukarı gelsin; sonra uzun yatay
      // eksen X boyunca (satıra dizilir). Veride envanter duruşu yok; parçanın kendi ekseninden.
      const s = o.g.geo.boundingBox.getSize(new T.Vector3());
      const enKalin = Math.max(s.x, s.y, s.z);
      if (s.z < s.y && s.z <= s.x && s.z < 0.5 * enKalin) _q1.setFromAxisAngle(X, -Math.PI / 2);
      else if (s.x < s.y && s.x < s.z && s.x < 0.5 * enKalin) _q1.setFromAxisAngle(Z, Math.PI / 2);
      else _q1.identity();
      ic.quaternion.copy(_q1);
      ic.updateMatrixWorld(true);
      const b0 = new T.Box3().setFromObject(o.mesh);
      if (b0.max.z - b0.min.z > 1.3 * (b0.max.x - b0.min.x)) { _q2.setFromAxisAngle(Yk, Math.PI / 2); ic.quaternion.premultiply(_q2); }
      const k = new T.Group();
      k.add(ic);
      k.updateMatrixWorld(true);
      const kutu = new T.Box3().setFromObject(o.mesh);
      grup.add(k);
      const etiket = el('div', 'etiket3b envanter', kisaAd(e.ad) + ' ×' + e.adet);
      const oge = { ad: 'parca:' + e.parca, parca: e.parca, nesne: k, kutu, el: etiket, konum: new T.Vector3(),
        yazi: etiket.textContent, etiketPx: olc.measureText(etiket.textContent).width + 4, kabuk: null };
      ogeler.push(oge);
      r3.envAdla.set(oge.ad, oge);
    });
    r3.sahne.add(grup);
    r3.envanter = { grup, ogeler };
  }
  const ENV_ETIKET_PX = 700;                          // tuval bundan darsa envanter etiketsiz (telefon)
  const ENV_ETIKET_Y = 20;                            // envanter etiketinin ekrandaki boyu (px)
  function envanterDiz(gen, pxmm) {
    // gen: satır genişliği (mm). pxmm > 0: etiketli diziliş, her parçanın yeri en az etiketinin ekrandaki eni kadar;
    // satır arası en az bir etiket boyu + pay (z yönü ekranda kz kadar kısalır). 0: etiketsiz. Değiştiyse true. (arac B6)
    const anahtar = gen + '/' + (pxmm ? pxmm.toFixed(4) : '0');
    if (r3.envAnahtar === anahtar) return false;
    r3.envAnahtar = anahtar;
    const ed = ENV_YON, kz = Math.sqrt(Math.max(0.05, 1 - ed[2] * ed[2] / (ed[0] * ed[0] + ed[1] * ed[1] + ed[2] * ed[2])));
    const ara = pxmm ? Math.max(34, (ENV_ETIKET_Y + 6) / (pxmm * kz), 10 + (ENV_ETIKET_Y / 2 + 4) / (pxmm * kz)) : 34;
    let x = 0, z = 0, der = 0;
    const etiketBoy = pxmm ? ENV_ETIKET_Y / (pxmm * kz) : 0;
    r3.envanter.ogeler.forEach((o) => {
      const b = o.kutu, w = b.max.x - b.min.x, d = b.max.z - b.min.z;
      const en = Math.max(w, pxmm ? (o.etiketPx + 10) / pxmm : 0);
      if (x > 0 && x + (pxmm ? en : w) > gen) { x = 0; z += der + ara; der = 0; }
      o.nesne.position.set(x - b.min.x, -b.min.y, z - b.min.z);
      o.konum.set(x, 0, z + d + 10);
      // etiketli dizilişte etiketin yerdeki izi (mm) kadraja girer: satır sonundaki etiket tuvalden taşmasın
      o.etiketKutu = pxmm ? new T.Box3(new T.Vector3(x, 0, z + d + 10 - etiketBoy / 2), new T.Vector3(x + o.etiketPx / pxmm, 0, z + d + 10 + etiketBoy / 2)) : null;
      x += en + 16;
      der = Math.max(der, d);
    });
    r3.envanter.grup.updateMatrixWorld(true);
    return true;
  }
  function envanterOlcek() {
    // kameranın bu dizilişi sığdıracağı yerden bakınca en uzaktaki etiketin derinliğinde ekranda mm başına piksel
    const h = kameraHedefi(ENV_EKRAN, 0);
    const f = h.hedef.clone().sub(h.konum).normalize();
    let derin = 1;
    r3.envanter.ogeler.forEach((o) => { derin = Math.max(derin, o.konum.clone().sub(h.konum).dot(f)); });
    return r3.tuval.clientHeight / 2 / (Math.tan(T.MathUtils.degToRad(r3.kamera.fov / 2)) * derin);
  }
  const ENV_SATIR_PAY = 0.6, ENV_EN_AZ_PXMM = 0.15;
  function envanterHazirla() {
    // satır genişliği tuvalin oranından (dik / yatay: taban 360 / 640 mm). Etiketliyse diz → ölç → yeniden diz; ölçek
    // kullanılandan küçük düşmeyince durur. Oturmazsa ya da ölçek çok küçülürse etiketsiz (arac). Değiştiyse true.
    const once = r3.envAnahtar;
    const taban = r3.kamera.aspect < 1.05 ? 360 : 640;
    const W = r3.tuval.clientWidth;
    r3.envSigmadi = false;
    if (W < ENV_ETIKET_PX) envanterDiz(taban, 0);
    else {
      let pxmm = 0, oturdu = false;
      for (let i = 0; i < 16 && !oturdu; i++) {
        envanterDiz(pxmm ? Math.max(taban, Math.round(ENV_SATIR_PAY * W / pxmm)) : taban, pxmm);
        const olcek = envanterOlcek();
        if (pxmm && olcek >= pxmm) oturdu = true;
        else pxmm = Math.floor(olcek * 0.97 * 1e4) / 1e4;
      }
      if (!oturdu || pxmm < ENV_EN_AZ_PXMM) { r3.envSigmadi = true; envanterDiz(taban, 0); }
    }
    return r3.envAnahtar !== once;
  }

  // ------------------------------------------------------------------ kamera
  const kadrajda = (g, d) => g.cerceve === 'gorunen' || (Array.isArray(g.cerceve) && herhangi(d.ad, g.cerceve));
  function supurmeKutusu() {
    // kanatların süpürdüğü daire (merkez, eksen, yarıçap): dünya eksenlerinde yarı boy r·√(1 − a_i²)
    const b = new T.Box3();
    if (!ROTOR || !(ROTOR.yaricap_mm > 0)) return b;
    const m = ROTOR.merkez, a = new T.Vector3(ROTOR.eksen[0], ROTOR.eksen[1], ROTOR.eksen[2]).normalize(), r = ROTOR.yaricap_mm;
    const e = [a.x, a.y, a.z].map((c) => r * Math.sqrt(Math.max(0, 1 - c * c)));
    b.min.set(m[0] - e[0], m[1] - e[1], m[2] - e[2]);
    b.max.set(m[0] + e[0], m[1] + e[1], m[2] + e[2]);
    return b;
  }
  function tumKutu(rotorlu) {
    const k = new T.Box3();
    r3.dugumler.forEach((d) => k.union(d.kutu));
    r3.kablolar.forEach((d) => k.union(d.kutu));
    if (rotorlu) {
      const s = supurmeKutusu();
      if (!s.isEmpty()) k.union(s);
    }
    return k;
  }
  function kameraHedefi(e, no) {
    let yon, kutu = new T.Box3(), pay = 1.1;
    if (r3.odak && e === ekran) return sigdir(r3.odak.kutu, r3.odak.yon, 1.35, 0);   // kameraOdakla
    if (e.sahne === 'envanter') {
      yon = ENV_YON;
      r3.envanter.ogeler.forEach((o) => { kutu.union(new T.Box3().setFromObject(o.nesne)); if (o.etiketKutu) kutu.union(o.etiketKutu); });
      pay = 1.12;
    } else if (adimEkrani(e)) {
      // B3: bu adımda kayan her parça (takılan alt grup dahil) başlangıç ve son yeriyle, çizilen kablo bütünüyle
      // kadrajda; öbürleri adımın kadrajına (cerceve) göre
      const g = ekranGorunus(e)[no || 0] || { yon: GENEL_YON, cerceve: 'gorunen' };
      yon = g.yon || GENEL_YON;
      pay = 1.18;
      const n = e.no;
      r3.dugumler.concat(r3.kablolar).forEach((d) => {
        if (d.adim > n) return;
        const iz = r3.izler && r3.izler.get(d);
        const kayar = !!(iz && (iz.hareket.length || iz.acik.length));
        if (!kayar && !kadrajda(g, d)) return;
        kutu.union(d.kutu.clone().translate(iz ? iz.ayrik : new T.Vector3()));
        if (iz && iz.hareket.length) kutu.union(d.kutu.clone().translate(iz.baslangic));
        if (iz) iz.ekKutular.forEach((b) => kutu.union(b));
      });
      if (kutu.isEmpty()) r3.dugumler.forEach((d) => { if (d.adim <= n) kutu.union(d.kutu); });
    } else {
      // bütün model; kanatlar dönebilen ekranda süpürdükleri daire de (B3)
      const rotorlu = e.sahne === 'rotor';
      yon = (e && e.yon) || (rotorlu ? ROTOR_YON : GENEL_YON);
      kutu = tumKutu(rotorlu);
      pay = 1.08;
      if (donerMi(e) && !kutu.isEmpty()) {
        // döner tabla: kutu ortasından geçen dikey eksen çevresindeki silindir (yarıçap parça kutularının köşelerinden
        // ve süpürülen daireden); silindirin alt ve üst çemberindeki noktalar sığdırılır: her açıdan sığar, kare kutunun
        // köşelerini sığdırmaktan √2'ye dek daha yakın
        const c = kutu.getCenter(new T.Vector3());
        let R = 0;
        const koseler = (b) => { [b.min.x, b.max.x].forEach((x) => [b.min.z, b.max.z].forEach((z) => { R = Math.max(R, Math.hypot(x - c.x, z - c.z)); })); };
        r3.dugumler.forEach((d) => koseler(d.kutu));
        r3.kablolar.forEach((d) => koseler(d.kutu));
        if (rotorlu) koseler(supurmeKutusu());
        const noktalar = [];
        for (let i = 0; i < 24; i++) {
          const a = i / 24 * 2 * Math.PI, x = c.x + R * Math.cos(a), z = c.z + R * Math.sin(a);
          noktalar.push(new T.Vector3(x, kutu.min.y, z), new T.Vector3(x, kutu.max.y, z));
        }
        kutu.min.x = c.x - R; kutu.max.x = c.x + R; kutu.min.z = c.z - R; kutu.max.z = c.z + R;
        return sigdir(kutu, new T.Vector3(yon[0], yon[1], yon[2]).normalize(), pay / Math.cos(Math.PI / 24), girisBandi(e), noktalar);
      }
    }
    if (kutu.isEmpty()) kutu.set(new T.Vector3(-50, 0, -50), new T.Vector3(50, 100, 50));
    return sigdir(kutu, new T.Vector3(yon[0], yon[1], yon[2]).normalize(), pay, girisBandi(e));
  }
  function girisBandi(e) {
    // girişte üstteki yazı kutusunun altı boş kalsın (görüntünün üst bandı, tuval boyuna oran)
    if (e.tur !== 'giris') return 0;
    const kat = $('giris-katman').getBoundingClientRect(), tv = r3.tuval.getBoundingClientRect();
    return tv.height > 0 && kat.height > 0 ? kis((kat.bottom - tv.top + 12) / tv.height, 0, 0.45) : 0;
  }
  function sigdir(kutu, d, pay, bant, noktalar) {
    // kutunun 8 köşesi (ya da verilen noktalar) görüş konisine sığana dek uzaklık (ikili arama); bant kadar aşağı (arac)
    bant = bant || 0;
    const k = noktalar || [];
    if (!noktalar) for (let i = 0; i < 8; i++) k.push(new T.Vector3(i & 1 ? kutu.max.x : kutu.min.x, i & 2 ? kutu.max.y : kutu.min.y, i & 4 ? kutu.max.z : kutu.min.z));
    const f = d.clone().negate();
    let up = new T.Vector3(0, 1, 0);
    if (Math.abs(f.dot(up)) > 0.999) up = new T.Vector3(0, 0, -1);
    const r = new T.Vector3().crossVectors(f, up).normalize();
    const u = new T.Vector3().crossVectors(r, f).normalize();
    const t = kutu.getCenter(new T.Vector3());
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    k.forEach((c) => { const v = c.clone().sub(t); const x = v.dot(r), y = v.dot(u); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
    t.addScaledVector(r, (x0 + x1) / 2).addScaledVector(u, (y0 + y1) / 2);
    const tv0 = Math.tan(T.MathUtils.degToRad(r3.kamera.fov / 2)), th = tv0 * r3.kamera.aspect, tv = tv0 * (1 - bant);
    let a = 20, b = 20000;
    for (let it = 0; it < 50; it++) {
      const D = (a + b) / 2, cp = t.clone().addScaledVector(d, D);
      const sigdi = k.every((c) => {
        const v = c.clone().sub(cp), z = v.dot(f);
        return z > 10 && Math.abs(v.dot(r)) <= z * th / pay && Math.abs(v.dot(u)) <= z * tv / pay;
      });
      if (sigdi) b = D; else a = D;
    }
    t.addScaledVector(u, bant * tv0 * b);            // bant kadar yukarı bak: nesne alttaki boşluğa iner
    return { konum: t.clone().addScaledVector(d, b), hedef: t };
  }
  function kameraGit(h, ani) {
    const c = r3.kamera, kt = r3.kontrol;
    if (ani || az) {
      r3.kamGecis = null;
      c.position.copy(h.konum);
      kt.target.copy(h.hedef);
      kt.update();
      iste();
      return;
    }
    r3.kamGecis = { t0: performance.now(), p0: c.position.clone(), h0: kt.target.clone(), p1: h.konum.clone(), h1: h.hedef.clone() };
    iste();
  }
  function kameraKare(zaman) {
    const g = r3.kamGecis;
    if (!g) return false;
    const k = yumusak(kis((zaman - g.t0) / 1000 / KAMERA_SURE, 0, 1));
    const h = g.h0.clone().lerp(g.h1, k);
    const o0 = g.p0.clone().sub(g.h0), o1 = g.p1.clone().sub(g.h1);
    const r0 = o0.length(), r1 = o1.length();
    const q = new T.Quaternion().setFromUnitVectors(o0.normalize(), o1.normalize());
    const qk = new T.Quaternion().slerp(q, k);
    r3.kamera.position.copy(h).addScaledVector(o0.applyQuaternion(qk), r0 + (r1 - r0) * k);
    r3.kontrol.target.copy(h);
    if (k >= 1) r3.kamGecis = null;
    return true;
  }
  function kameraSifirla() {
    if (!r3 || !hazir || !sahneGorunur()) return;
    [...gorunusKutusu.children].forEach((x, j) => x.setAttribute('aria-pressed', j === 0 ? 'true' : 'false'));
    r3.oynadi = false;
    r3.gorunusNo = 0;
    r3.odak = null;
    etiketKutusu();
    kameraGit(kameraHedefi(ekran, 0), false);
  }
  function kameraOdakla(adlar, yon) {
    // bu nesnelere çerçevele (yon verilmezse o anki bakış yönü); null → ekranın kamerası
    if (!r3 || !hazir || !ekran) return 0;
    if (adlar === null || adlar === undefined || (Array.isArray(adlar) && !adlar.length)) {
      r3.odak = null;
      r3.oynadi = false;
      kameraGit(kameraHedefi(ekran, r3.gorunusNo || 0), false);
      return 0;
    }
    const dugumler = dugumlerAdla(eslesenAdlar(adlar, ekran));
    if (!dugumler.length) { hata('kameraOdakla: eşleşme yok: ' + [].concat(adlar).join(', ')); return 0; }
    const kutu = new T.Box3();
    dugumler.forEach((d) => { if (d.tur === 'kablo') kutu.union(d.kutu); else kutu.union(new T.Box3().setFromObject(d.nesne)); });
    kutu.expandByScalar(8);
    const v = Array.isArray(yon) && yon.length === 3 ? new T.Vector3(yon[0], yon[1], yon[2])
      : r3.kamera.position.clone().sub(r3.kontrol.target);
    if (v.lengthSq() < 1e-9) v.set(GENEL_YON[0], GENEL_YON[1], GENEL_YON[2]);
    r3.odak = { kutu, yon: v.normalize() };
    r3.oynadi = false;
    kameraGit(kameraHedefi(ekran, 0), false);
    return dugumler.length;
  }

  // ------------------------------------------------------------------ adım motoru (arac KY/A evreleri, veriden)
  // Adım N'in evreleri: (1) bu adımda takılan ayrık grup ofsetinden yerine kayar; (2) yeni bileşenler YEL.adimlar[].yeni
  // sırasıyla, art arda gelen aynı parçalar bir evrede, giris vektörü kadar uzaktan yerine kayar (giris yoksa evre
  // başında belirir); (3) yeni kablolar bir ucundan öbürüne çizilir — iki ucu da modelin dışında olan kablo (güç
  // kaynağına giden) en son. Bu sıra veriden türetilir; tasarim.json'da adım içi sıra elle yazılmamıştır.
  function adimEvreleri(n) {
    const a = ADIM.get(n);
    if (!a) return [];
    const ev = [];
    AYRIK.forEach((g) => {
      if (g.takilma_adimi === n && Array.isArray(g.ofset)) ev.push({ sure: TAKILMA_SURE, o: [{ ad: g.bilesenler || [], ofset: g.ofset }] });
    });
    // P7 (SOZLESME-ONERI): adimlar[].blok = yeni'deki adların alt kümesi; bu adlar TEK evrede birlikte kayar
    // (masada kurulup tek parça takılan alt montaj, ör. dönme dolabın ön göbeği). Evre, listedeki ilk adın
    // yeni'deki yerinde açılır; her ad kendi giris vektörüyle kayar. blok yoksa evreler aynen.
    const BLOK = Array.isArray(a.blok) ? a.blok : [];
    let son = null, blok = null;
    (a.yeni || []).forEach((ad) => {
      const b = BILESEN.get(ad);
      if (!b) return;
      const o = { ad: [ad], ofset: (a.giris && a.giris[ad]) || null };
      if (BLOK.indexOf(ad) >= 0) {
        if (!blok) { blok = { parca: null, o: [] }; ev.push(blok); }
        blok.o.push(o);
        son = null;
        return;
      }
      if (!son || son.parca !== b.parca) { son = { parca: b.parca, o: [] }; ev.push(son); }
      son.o.push(o);
    });
    const disMi = (k) => { const x = KABLO.get(k); return !(x.uc0 && x.uc0.bilesen) && !(x.uc1 && x.uc1.bilesen); };
    const kab = (a.kablolar || []).filter((k) => KABLO.has(k));
    const ic = kab.filter((k) => !disMi(k)), dis = kab.filter(disMi);
    if (ic.length) ev.push({ sure: KABLO_SURE, o: ic.map((k) => ({ ad: [k], acik: [0, 1] })) });
    if (dis.length) ev.push({ sure: KABLO_SURE, o: dis.map((k) => ({ ad: [k], acik: [0, 1] })) });
    return ev;
  }
  function izleriHazirla(n, gecikme) {
    // adım n'de görünen her düğüm için: ayrık konum, kayma hareketleri, çizilme, görünme anı (arac izleriHazirla)
    const izler = new Map();
    let t = gecikme;
    const evreler = adimEvreleri(n).map((e) => {
      const s = e.sure || EVRE_SURE;
      const r = { bas: t, sure: s, o: e.o, dugumler: [] };
      t += s + EVRE_ARA;
      return r;
    });
    const toplam = evreler.length ? t : 0;
    r3.dugumler.concat(r3.kablolar).forEach((d) => {
      if (d.adim > n) return;
      const iz = { ayrik: new T.Vector3(), grup: -1, hareket: [], acik: [], ekKutular: [], gorunBas: d.adim < n ? -1 : Infinity, baslangic: null };
      AYRIK.forEach((g, gi) => {
        if ((g.adimlar || []).indexOf(n) >= 0 && (g.bilesenler || []).indexOf(d.ad) >= 0) { iz.ayrik.set(g.ofset[0], g.ofset[1], g.ofset[2]); iz.grup = gi; }
      });
      const bas = new T.Vector3();
      evreler.forEach((e) => e.o.forEach((o) => {
        if (!herhangi(d.ad, o.ad)) return;
        iz.gorunBas = Math.min(iz.gorunBas, e.bas);
        if (e.dugumler.indexOf(d) < 0) e.dugumler.push(d);
        if (o.ofset && d.tur === 'bilesen' && (o.ofset[0] || o.ofset[1] || o.ofset[2])) {
          const v = new T.Vector3(o.ofset[0], o.ofset[1], o.ofset[2]);
          iz.hareket.push({ bas: e.bas, sure: e.sure, v });
          bas.add(v);
        }
        if (o.acik && d.acikUni) iz.acik.push({ bas: e.bas, sure: e.sure, s0: o.acik[0], s1: o.acik[1] });
      }));
      if (d.adim === n && iz.gorunBas === Infinity) iz.gorunBas = 0;
      iz.baslangic = iz.ayrik.clone().add(bas);
      izler.set(d, iz);
    });
    // kablo ucu kayan bir parçaya takılıysa kablonun kutusu o kadar ötelenir (kadraj, kaydırma sınırı; kaba)
    r3.kablolar.forEach((d) => {
      const iz = izler.get(d);
      if (!iz) return;
      d.ucParca.forEach((p) => {
        const pz = p && izler.get(p);
        if (!pz) return;
        if (pz.ayrik.lengthSq() > 0) iz.ekKutular.push(d.kutu.clone().translate(pz.ayrik));
        if (pz.hareket.length) iz.ekKutular.push(d.kutu.clone().translate(pz.baslangic));
      });
    });
    return { izler, evreler, toplam };
  }
  function poz(d, iz, t) {
    // düğümün t anındaki yeri: tasarım yeri + ayrık ofset + kayma ofsetleri (sıfıra iner); adım ekranında rotor 0°
    const p = d.nesne.position.copy(d.taban);
    d.nesne.quaternion.copy(d.tabanQ);
    p.add(iz.ayrik);
    iz.hareket.forEach((h) => { const e = yumusak(kis((t - h.bas) / h.sure, 0, 1)); p.addScaledVector(h.v, 1 - e); });
  }
  function zamanUygula(t) {
    const a = r3.anim;
    a.izler.forEach((iz, d) => {
      if (d.tur === 'kablo') {
        let acik = 1;
        if (iz.acik.length) {
          acik = undefined;
          iz.acik.forEach((c) => {
            if (t >= c.bas) acik = c.s0 + (c.s1 - c.s0) * yumusak(kis((t - c.bas) / c.sure, 0, 1));
            else if (acik === undefined) acik = c.s0;
          });
        }
        d.acikUni.value = acik;
        d.nesne.visible = t >= iz.gorunBas && acik > 0.002;
      } else {
        poz(d, iz, t);
        d.nesne.visible = t >= iz.gorunBas;
      }
    });
    r3.kablolar.forEach(kabloUclari);                 // parçalar yerleşince: uçlar onlarla
  }
  function animKare(zaman) {
    const a = r3.anim;
    if (!a) return false;
    const t = (zaman - a.t0) / 1000;
    zamanUygula(Math.min(t, a.toplam));
    if (t >= a.toplam) { r3.anim = null; return false; }
    return true;
  }
  function sahneEkran(kameraDa, ani) {
    // ekranın 3B durumu: envanter mi model mi; adımda izler ve animasyon (hareket azaltmada son hâl); vurgu, sınır,
    // gölge, etiketler, kamera
    if (!r3 || !hazir || !ekran) return;
    const e = ekran;
    r3.anim = null;
    r3.kontrol.autoRotate = donerMi(e);
    r3.kontrol.enableDamping = !az;
    const env = e.sahne === 'envanter', gizli = e.sahne === 'gizli';
    r3.envanter.grup.visible = env;
    r3.kok.visible = !env && !gizli;
    if (kameraDa) { r3.odak = null; r3.oynadi = false; r3.gorunusNo = 0; }
    solukUygula(solukListesi(e));                      // §9 S
    if (gizli) {
      // sahnesiz ekran: çizim yok; süren geçişler bırakılır (döngü çizmediği için hiç bitmezlerdi), sahneli ekrana
      // dönünce kamera oradan yeni hedefe geçer
      r3.izler = null;
      r3.kamGecis = null;
      r3.golgeGecis = null;
      r3.adimVurgu = null;
      vurguTemizle();
      etiketKatmani.replaceChildren();
      r3.etiketler = [];
      r3.ozel = [];
      r3.sinir = null;
      return;
    }
    if (env) envanterHazirla();
    const hepsi = r3.dugumler.concat(r3.kablolar);
    if (adimEkrani(e)) {
      const n = e.no;
      const p = izleriHazirla(n, kameraDa && !ani && !az ? Math.max(BASLA_GECIKME, KAMERA_SURE) : BASLA_GECIKME);
      r3.izler = p.izler;
      hepsi.forEach((d) => { if (d.adim > n) d.nesne.visible = false; });
      r3.anim = { t0: performance.now(), izler: p.izler, evreler: p.evreler, toplam: p.toplam };
      if (az || !p.evreler.length) { zamanUygula(p.toplam); r3.anim = null; } else zamanUygula(0);
    } else {
      r3.izler = null;
      hepsi.forEach((d) => {
        d.nesne.position.copy(d.taban);
        d.nesne.quaternion.copy(d.tabanQ);
        d.nesne.visible = true;
        if (d.acikUni) { d.acikUni.value = 1; d.kay0.value.set(0, 0, 0); d.kay1.value.set(0, 0, 0); }
      });
      if (e.sahne === 'rotor') rotorPozUygula();
    }
    vurguUygula();
    sinirAyarla();                                   // izler kurulduktan sonra: ayrık grupların yerleri dahil
    golgeAyarla(e);
    etiketleriAyarla(e);
    if (kameraDa) kameraGit(kameraHedefi(e, 0), !!ani);
    iste();
  }
  function sinirAyarla() {
    // kaydırma sınırı: ekrandaki nesneler (ayrık grupların yeri, kayan parçaların başlangıcı, süpürülen daire) + 90 mm
    const b = new T.Box3();
    if (ekran.sahne === 'envanter') r3.envanter.ogeler.forEach((o) => b.union(new T.Box3().setFromObject(o.nesne)));
    else {
      r3.dugumler.concat(r3.kablolar).forEach((d) => {
        b.union(d.kutu);
        const iz = r3.izler && r3.izler.get(d);
        if (iz) {
          b.union(d.kutu.clone().translate(iz.ayrik));
          b.union(d.kutu.clone().translate(iz.baslangic));
          iz.ekKutular.forEach((k) => b.union(k));
        }
      });
      if (ekran.sahne === 'rotor') { const s = supurmeKutusu(); if (!s.isEmpty()) b.union(s); }
    }
    r3.sinir = b.isEmpty() ? null : b.expandByScalar(90);
  }

  // ------------------------------------------------------------------ rotor (kanatlar): merkez/eksen çevresinde dönme
  function rotorHizAyarla(rpm) {
    const v = Number(rpm);
    if (!isFinite(v)) { hata('rotor.hizAyarla: sayı değil: ' + rpm); return; }
    rotor.rpm = v;
    iste();
  }
  // açı yalnız 'rotor' sahneli ekranda, hareket azaltma kapalıyken, sahne görünürken ilerler
  const rotorDonmeli = () => !!(r3 && hazir && ROTOR && ekran && ekran.sahne === 'rotor' && !az && rotor.rpm !== 0 && sahneGorunur());
  function rotorPozUygula() {
    // arac poz'daki mandal pivot dönmesinin sürekli hâli: p = R(θ)(taban − merkez) + merkez, q = R(θ)·tabanQ
    if (!r3 || !hazir || !ROTOR) return;
    const q = new T.Quaternion().setFromAxisAngle(r3.rotorEksen, rotor.aci);
    r3.rotorDugumleri.forEach((d) => {
      d.nesne.position.copy(d.taban).sub(r3.rotorMerkez).applyQuaternion(q).add(r3.rotorMerkez);
      d.nesne.quaternion.copy(d.tabanQ).premultiply(q);
    });
  }
  function rotorKare(dt) {
    if (!rotorDonmeli()) return false;
    rotor.aci += kis(rotor.rpm * 2 * Math.PI / 60 * dt, -ROTOR_KARE_EN_COK, ROTOR_KARE_EN_COK);
    rotorPozUygula();
    return true;
  }

  // ------------------------------------------------------------------ gölge öbekleri (ana gövde + her ayrık grup)
  function golgeAyarla(e) {
    const G = r3.golgeler;
    r3.golgeGecis = null;
    if (e.sahne === 'envanter' || e.sahne === 'gizli') { G.forEach((g) => { g.visible = false; g.userData.var = false; }); return; }
    const kutular = new Map();
    r3.dugumler.forEach((d) => {
      if (adimEkrani(e) && d.adim > e.no) return;
      const iz = r3.izler && r3.izler.get(d);
      const k = iz && iz.grup >= 0 ? iz.grup + 1 : 0;
      if (!kutular.has(k)) kutular.set(k, new T.Box3());
      kutular.get(k).union(d.kutu.clone().translate(iz ? iz.ayrik : new T.Vector3()));
    });
    const liste = [];
    G.forEach((g, i) => {
      const kutu = kutular.get(i);
      if (!kutu) { g.visible = false; g.userData.var = false; return; }
      const c = kutu.getCenter(new T.Vector3()), s = kutu.getSize(new T.Vector3());
      const hedef = { x: c.x, z: c.z, sx: s.x * 1.5 + 30, sz: s.z * 1.25 + 30 };
      g.visible = true;
      if (az || !g.userData.var) {
        g.position.set(hedef.x, 0.05, hedef.z); g.scale.set(hedef.sx, hedef.sz, 1); g.userData.var = true;
      } else {
        liste.push({ g, a: { x: g.position.x, z: g.position.z, sx: g.scale.x, sz: g.scale.y }, b: hedef });
      }
    });
    if (liste.length) r3.golgeGecis = { t0: performance.now(), liste };
  }
  function golgeKare(zaman) {
    const gg = r3.golgeGecis;
    if (!gg) return false;
    const k = yumusak(kis((zaman - gg.t0) / 1000 / KAMERA_SURE, 0, 1));
    gg.liste.forEach(({ g, a, b }) => {
      const L = (p) => a[p] + (b[p] - a[p]) * k;
      g.position.set(L('x'), 0.05, L('z'));
      g.scale.set(L('sx'), L('sz'), 1);
    });
    if (k >= 1) r3.golgeGecis = null;
    return true;
  }

  // ------------------------------------------------------------------ yön etiketleri (Ön / Arka / Sağ / Sol) ve envanter
  function etiketleriAyarla(e) {
    etiketKatmani.replaceChildren();
    r3.etiketler = [];
    r3.etiketKutu = null;
    r3.yasak = null;
    // boyutla(): eşik aşılınca ya da etiketler sığmaz olunca (envanterHazirla) yeniden kurulur
    r3.envEtiketli = e.sahne === 'envanter' && r3.tuval.clientWidth >= ENV_ETIKET_PX && !r3.envSigmadi;
    r3.ozel = [];
    if (yonEtiketliMi(e)) {
      ozelEtiketler(e);                               // önce: yön etiketleri bunlardan da kaçınır
      YONLER.forEach(([ad, y]) => {
        const x = el('div', 'etiket3b yon', ad);
        etiketKatmani.appendChild(x);
        r3.etiketler.push({ el: x, ad, yon: new T.Vector3(y[0], y[1], y[2]), konum: new T.Vector3(), orta: true, yw: 0, yh: 0, son: null });
      });
      etiketKutusu();
    } else if (r3.envEtiketli) {
      r3.envanter.ogeler.forEach((o) => {
        etiketKatmani.appendChild(o.el);
        r3.etiketler.push({ el: o.el, konum: o.konum, orta: false });
      });
    }
  }
  // §9 E ve S: adım 19 ve Bağlantılar'da Y kablonun M20 ucu "VM (+, kırmızı) — M20 yazısına bak" / "GND (−)"; soluk parçalar
  // "Dene'de takılır". Konum dünyada (kablo ucu / parça kutusunun ortası), ekranda ucun üstüne ya da altına konur.
  function ozelEtiketler(e) {
    const ekle = (yazi, sinif, d, konumFn) => {
      const x = el('div', 'etiket3b ' + sinif, yazi);
      etiketKatmani.appendChild(x);
      r3.ozel.push({ el: x, d, konumFn, konum: new T.Vector3(), alt: false, yw: 0, yh: 0 });
    };
    // kablonun bileşene takılı ucu (uc0 → yolun başı, uc1 → sonu; ikisi de bileşenliyse uc0) + uç kayması
    const kabloUcu = (d, k) => {
      const bas = !!(k.uc0 && k.uc0.bilesen) || !(k.uc1 && k.uc1.bilesen);
      const p = k.yol[bas ? 0 : k.yol.length - 1];
      return (v) => v.set(p[0], p[1], p[2]).add(bas ? d.kay0.value : d.kay1.value);
    };
    if ((adimEkrani(e) && e.no === ADIM_SAYISI) || e.kimlik === 'baglanti') {
      VM_GND.forEach(([ad, yazi, sinif]) => {
        const d = r3.adla.get(ad), k = KABLO.get(ad);
        if (!d || !k || !Array.isArray(k.yol) || !k.yol.length) return;
        ekle(yazi, 'kutup uc ' + sinif, d, kabloUcu(d, k));
      });
    }
    const s = solukListesi(e);
    if (s.length) {
      const dl = s.map((ad) => r3.adla.get(ad)).filter(Boolean);
      const bil = dl.filter((d) => d.tur === 'bilesen');
      const yazi = metinAl('soluk', "Dene'de takılır");   // P2 (SOZLESME-ONERI): montaj akışında Dene yok
      if (bil.length) {
        // bileşen varsa onların kutusunun ortası
        ekle(yazi, 'sonra soluk', bil[0], (v) => {
          const b = new T.Box3();
          bil.forEach((d) => b.union(d.kutu.clone().translate(d.nesne.position.clone().sub(d.taban))));
          return b.getCenter(v);
        });
      } else if (dl.length) {
        // yalnız kablo (T9: y_kablo_usba; fiş kablonun ucu): bileşene takılı ucu (powerbank ağzı)
        const d = dl[0], k = KABLO.get(d.ad);
        if (Array.isArray(k.yol) && k.yol.length) {
          ekle(yazi, 'sonra soluk', d, kabloUcu(d, k));
          // P8 (SOZLESME-ONERI): etiket kolun üstüne binmesin: kolun dünyadaki izi ozelYerlestir'e
          if (k.yol.length > 1) r3.ozel[r3.ozel.length - 1].iz = new T.CatmullRomCurve3(
            k.yol.map((q) => new T.Vector3(q[0], q[1], q[2])), false, 'centripetal').getPoints(Math.max(32, 4 * k.yol.length));
        }
      }
    }
  }
  function etiketKutusu() {
    // B4: yön etiketleri o anki açının kadrajındaki parçaların (cerceve + bu adımda kayanlar, son yerlerinde) kutusunun
    // dışına konur
    if (!r3 || !hazir || !r3.etiketler.length || !yonEtiketliMi(ekran)) return;
    const kutu = new T.Box3();
    if (adimEkrani(ekran)) {
      const g = ekranGorunus(ekran)[r3.gorunusNo || 0] || { cerceve: 'gorunen' };
      const n = ekran.no;
      r3.dugumler.forEach((d) => {
        if (d.adim > n) return;
        const iz = r3.izler && r3.izler.get(d);
        if (!(iz && iz.hareket.length) && !kadrajda(g, d)) return;
        kutu.union(d.kutu.clone().translate(iz ? iz.ayrik : new T.Vector3()));
      });
    } else r3.dugumler.forEach((d) => kutu.union(d.kutu));
    if (kutu.isEmpty()) return;
    const c = kutu.getCenter(new T.Vector3()), m = 10;
    const yer = { 'Ön': [c.x, kutu.max.z + m], 'Arka': [c.x, kutu.min.z - m], 'Sağ': [kutu.max.x + m, c.z], 'Sol': [kutu.min.x - m, c.z] };
    r3.etiketler.forEach((x) => x.konum.set(yer[x.ad][0], c.y, yer[x.ad][1]));
    r3.etiketKutu = kutu;
    iste();
  }
  function yasakAlanlar() {
    // etiketlerin altında kalmayacağı sahne düğmeleri ve sahne üstü katmanın öğeleri (tuvale göre px, 4 px payla)
    const tv = r3.tuval.getBoundingClientRect(), out = [];
    const ekle = (q) => { if (q.width >= 1 && q.height >= 1) out.push({ x0: q.left - tv.left - 4, y0: q.top - tv.top - 4, x1: q.right - tv.left + 4, y1: q.bottom - tv.top + 4 }); };
    // P9 (SOZLESME-ONERI): girişte giriş kartı ve Hareket düğmesi de sahnenin üstünde (fixed, z-index 3)
    ['sahne-arac', 'gorunusler', 'ipucu', 'sahne-uyari', 'giris-katman', 'hareket'].forEach((id) => {
      const x = $(id);
      if (!x || x.hidden || !x.getClientRects().length) return;
      ekle(x.getBoundingClientRect());
    });
    [...sahneUst.children].forEach((x) => { if (x.getClientRects().length) ekle(x.getBoundingClientRect()); });
    return out;
  }
  let _v = null, _m = null, _u = null;
  function ekranda(p, w, h) {
    _v = (_v || new T.Vector3()).copy(p).project(r3.kamera);
    return { x: (_v.x + 1) / 2 * w, y: (1 - _v.y) / 2 * h, z: _v.z };
  }
  const kesisim = (r, z) => Math.max(0, Math.min(r.x1, z.x1) - Math.max(r.x0, z.x0)) * Math.max(0, Math.min(r.y1, z.y1) - Math.max(r.y0, z.y0));
  // İ8: görünen her bileşenin (kablolar hariç: kutuları ince teli değil boşluğu kaplar) o anki yerdeki kutusunun ekran
  // dikdörtgeni, 6 px'lik ızgarada birleşim; toplam tablosuyla bir dikdörtgendeki dolu alan O(1)
  function modelIzgarasi(w, h) {
    const G = 6, W = Math.ceil(w / G), H = Math.ceil(h / G);
    const dolu = new Uint8Array(W * H), v = new T.Vector3(), kay = new T.Vector3();
    r3.dugumler.forEach((d) => {
      if (!d.nesne.visible) return;
      kay.copy(d.nesne.position).sub(d.taban);
      const b = d.kutu;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, arka = false;
      for (let i = 0; i < 8; i++) {
        v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).add(kay).project(r3.kamera);
        if (v.z > 1) { arka = true; break; }
        const sx = (v.x + 1) / 2 * w, sy = (1 - v.y) / 2 * h;
        x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
      }
      if (arka) return;
      const i0 = Math.max(0, Math.floor(x0 / G)), i1 = Math.min(W - 1, Math.floor(x1 / G));
      const j0 = Math.max(0, Math.floor(y0 / G)), j1 = Math.min(H - 1, Math.floor(y1 / G));
      for (let j = j0; j <= j1; j++) dolu.fill(1, j * W + i0, j * W + i1 + 1);
    });
    const S = new Int32Array((W + 1) * (H + 1));
    for (let j = 0; j < H; j++) {
      let satir = 0;
      for (let i = 0; i < W; i++) { satir += dolu[j * W + i]; S[(j + 1) * (W + 1) + i + 1] = S[j * (W + 1) + i + 1] + satir; }
    }
    return {
      alan(r) {
        const i0 = kis(Math.floor(r.x0 / G), 0, W), i1 = kis(Math.ceil(r.x1 / G), 0, W);
        const j0 = kis(Math.floor(r.y0 / G), 0, H), j1 = kis(Math.ceil(r.y1 / G), 0, H);
        if (i1 <= i0 || j1 <= j0) return 0;
        return (S[j1 * (W + 1) + i1] - S[j0 * (W + 1) + i1] - S[j1 * (W + 1) + i0] + S[j0 * (W + 1) + i0]) * G * G;
      },
    };
  }
  // §9 E/S: özel etiketleri yerleştirir; kapladıkları dikdörtgenleri (yön etiketleri kaçınsın) döndürür
  function ozelYerlestir(w, h) {
    const out = [];
    const L = r3.ozel || [];
    if (!L.length) return out;
    const P = L.map((x) => {
      const d = x.d, acik = !d.acikUni || d.acikUni.value > 0.002;
      if (!d.nesne.visible || !acik) return null;
      const p = ekranda(x.konumFn(x.konum), w, h);
      return p.z < 1 && p.x > -20 && p.x < w + 20 && p.y > -20 && p.y < h + 20 ? p : null;
    });
    // VM ve GND: ekranda üstte olan ucun etiketi yukarı, öbürü aşağı (uçlar çakışsa bile etiketler ayrı)
    const uc = L.map((x, i) => i).filter((i) => L[i].el.classList.contains('uc') && P[i]);
    uc.forEach((i) => { L[i].alt = false; });
    if (uc.length === 2) { const [a, b] = uc; if (P[a].y > P[b].y + 0.5) L[a].alt = true; else L[b].alt = true; }
    L.forEach((x, i) => {
      const p = P[i];
      x.el.style.visibility = p ? 'visible' : 'hidden';
      if (!p) return;
      if (!x.yw) { x.yw = x.el.offsetWidth / 2; x.yh = x.el.offsetHeight; }
      const ara = 8;
      let px = kis(p.x, x.yw + 2, w - x.yw - 2);
      let py = kis(x.alt ? p.y + ara : p.y - ara - x.yh, 2, h - x.yh - 2);   // py = etiketin üst kenarı
      if (x.iz) {
        // P8 (SOZLESME-ONERI): soluk kablonun etiketi için dört aday yer (ucun üstü, altı, solu, sağı); kolun
        // ekrandaki izinden en az noktayı örten seçilir, eşitlikte üst (eski yer)
        const iz = [];
        x.iz.forEach((q) => { const s = ekranda(q, w, h); if (s.z < 1) iz.push(s); });
        let en = null;
        [[p.x, p.y - ara - x.yh], [p.x, p.y + ara], [p.x - ara - x.yw, p.y - x.yh / 2], [p.x + ara + x.yw, p.y - x.yh / 2]]
          .forEach(([ax, ay]) => {
            const qx = kis(ax, x.yw + 2, w - x.yw - 2), qy = kis(ay, 2, h - x.yh - 2);
            let c = 0;
            iz.forEach((s) => { if (s.x >= qx - x.yw - 3 && s.x <= qx + x.yw + 3 && s.y >= qy - 3 && s.y <= qy + x.yh + 3) c++; });
            if (!en || c < en.c) en = { c, qx, qy };
          });
        px = en.qx; py = en.qy;
      }
      x.el.style.transform = 'translate(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px) translate(-50%,0)';
      out.push({ x0: px - x.yw - 4, y0: py - 3, x1: px + x.yw + 4, y1: py + x.yh + 3 });
    });
    return out;
  }
  function etiketleriYerlestir() {
    if (!r3.etiketler.length) return;
    const w = r3.tuval.clientWidth, h = r3.tuval.clientHeight;
    // yön etiketleri: kadrajdaki parçaların ekrandaki dikdörtgeninin dışına, kendi yönlerinde itilir (modele binmesin)
    let dx0 = Infinity, dx1 = -Infinity, dy0 = Infinity, dy1 = -Infinity, merkez = null;
    const k = r3.etiketKutu;
    if (k) {
      for (let i = 0; i < 8; i++) {
        const p = ekranda(new T.Vector3(i & 1 ? k.max.x : k.min.x, i & 2 ? k.max.y : k.min.y, i & 4 ? k.max.z : k.min.z), w, h);
        dx0 = Math.min(dx0, p.x); dx1 = Math.max(dx1, p.x); dy0 = Math.min(dy0, p.y); dy1 = Math.max(dy1, p.y);
      }
      merkez = ekranda(k.getCenter(_m || (_m = new T.Vector3())), w, h);
    }
    const cx = (dx0 + dx1) / 2, cy = (dy0 + dy1) / 2;
    const yasak = r3.yasak || (r3.yasak = yasakAlanlar());
    // Yönün ekrandaki kısalması: kutu ortasından o yöne 50 mm'lik parçanın ekran boyu. Bakış ekseni boyunca uzanan
    // yönünki en uzununun %25'inden kısaysa etiket gizlenir (B4)
    const P = r3.etiketler.map((x) => ekranda(x.konum, w, h));
    const boy = r3.etiketler.map((x) => {
      if (!x.orta || !merkez) return 0;
      const q = ekranda((_u || (_u = new T.Vector3())).copy(x.yon).multiplyScalar(50).add(_m), w, h);
      return Math.hypot(q.x - merkez.x, q.y - merkez.y);
    });
    const enUzun = Math.max(0, ...boy);
    // §9 E/S özel etiketler (uç ve soluk): yerleri sabit (ucun üstü/altı); yön etiketleri bunlardan da kaçınır
    const dolu = ozelYerlestir(w, h);
    // İ8 (S9): görünen bütün parçaların ekrandaki doluluk ızgarası (yalnız yön etiketi varken)
    const izgara = r3.etiketler.some((x) => x.orta) && k ? modelIzgarasi(w, h) : null;
    r3.etiketler.forEach((x, i) => {
      const p = P[i];
      let px = p.x, py = p.y, gorunur = p.z < 1;
      if (x.orta && k && gorunur && boy[i] < 0.25 * enUzun) gorunur = false;
      else if (x.orta && k && gorunur) {
        if (!x.yw) { x.yw = x.el.offsetWidth / 2 + 6; x.yh = x.el.offsetHeight / 2 + 4; }
        let ddx = px - cx, ddy = py - cy;
        if (Math.abs(ddx) + Math.abs(ddy) < 1e-3) ddx = 1;
        const hx = (dx1 - dx0) / 2 + x.yw, hy = (dy1 - dy0) / 2 + x.yh;
        const s = Math.max(1, Math.min(hx / Math.max(Math.abs(ddx), 1e-6), hy / Math.max(Math.abs(ddy), 1e-6)));
        // ideal yer: kadraj kutusunun dışı, kendi yönünde (B4). Oradan yön ışını boyunca ve yanlara aday yerler denenir;
        // en az model pikseli + sahne düğmesi/öbür etiket çakışması + yer değiştirme cezası olan seçilir (İ8)
        const ix = cx + ddx * s, iy = cy + ddy * s;
        const L = Math.hypot(ddx, ddy), ux = ddx / L, uy = ddy / L;
        const icx = kis(ix, x.yw + 2, w - x.yw - 2), icy = kis(iy, x.yh + 2, h - x.yh - 2);
        let en = null;
        for (let a = -2; a <= 16; a++) {
          for (let b = -9; b <= 9; b++) {
            const qx = kis(ix + ux * a * 12 - uy * b * 14, x.yw + 2, w - x.yw - 2);
            const qy = kis(iy + uy * a * 12 + ux * b * 14, x.yh + 2, h - x.yh - 2);
            const r = { x0: qx - x.yw, y0: qy - x.yh, x1: qx + x.yw, y1: qy + x.yh };
            let c = izgara ? izgara.alan(r) : 0;
            yasak.forEach((z) => { c += 1000 * kesisim(r, z); });
            dolu.forEach((z) => { c += 40 * kesisim(r, z); });
            c += 1.5 * Math.hypot(qx - icx, qy - icy) + 1.5 * Math.abs(b) * 14;
            if (x.son) c += 0.3 * Math.hypot(qx - x.son[0], qy - x.son[1]);   // kare kare zıplamasın
            if (!en || c < en.c) en = { c, qx, qy, r };
          }
        }
        px = en.qx; py = en.qy;
        x.son = [px, py];
        dolu.push(en.r);
      } else {
        gorunur = gorunur && px > -40 && px < w + 40 && py > -20 && py < h + 20;
      }
      x.el.style.visibility = gorunur ? 'visible' : 'hidden';
      if (gorunur) x.el.style.transform = 'translate(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px) translate(' + (x.orta ? '-50%' : '0') + ',-50%)';
    });
  }

  // ------------------------------------------------------------------ çizim döngüsü (yalnız gerekince)
  let dongu = false, sonZaman = 0;
  function iste() {
    if (!r3 || dongu) return;
    dongu = true;
    requestAnimationFrame(kare);
  }
  function kare(zaman) {
    const dt = sonZaman ? Math.min(0.1, (zaman - sonZaman) / 1000) : 1 / 60;
    sonZaman = zaman;
    if (!sahneGorunur() || r3.kayip) { dongu = false; sonZaman = 0; return; }   // sahnesiz ekran / bağlam yok: çizim yok
    let devam = false;
    if (hazir) {
      devam = kameraKare(zaman) || devam;
      devam = animKare(zaman) || devam;
      devam = vurguKare(zaman) || devam;
      devam = golgeKare(zaman) || devam;
      devam = rotorKare(dt) || devam;
      // kaydırma sınırı: hedef ekrandaki nesnelerin çevresinde kalsın
      if (r3.sinir) r3.sinir.clampPoint(r3.kontrol.target, r3.kontrol.target);
    }
    const degisti = r3.kontrol.update(dt);
    devam = devam || degisti || r3.kontrol.autoRotate;
    r3.golge.material.visible = r3.kamera.position.y > 0;   // öbekler ortak malzemeli: alttan bakınca gölge yok
    r3.renderer.render(r3.sahne, r3.kamera);
    etiketleriYerlestir();
    olcum.kareler++;
    if (devam) requestAnimationFrame(kare);
    else { dongu = false; sonZaman = 0; }
  }
  function tuvalBoyu() {
    // yalnız tuval boyu ve kamera oranı; clientWidth okuması düzeni o an hesaplatır. Boy aynıysa setSize çağrılmaz
    // (tuvale boy atamak çizimi siler). Sahnesiz ekranda (0 boy) dokunulmaz.
    const w = r3.tuval.clientWidth, h = r3.tuval.clientHeight;
    if (!w || !h) return;
    if (w !== r3.tuvalW || h !== r3.tuvalH) {
      r3.tuvalW = w;
      r3.tuvalH = h;
      r3.renderer.setSize(w, h, false);
      r3.kamera.aspect = w / h;
      r3.kamera.updateProjectionMatrix();
    }
    const dpr = r3.renderer.getPixelRatio();
    r3.ortak.uCoz.value.set(w * dpr, h * dpr);
    r3.ortak.uKalin.value = CIZGI_PX * dpr;
  }
  function boyutla() {
    if (r3) {
      tuvalBoyu();
      if (hazir && sahneGorunur()) {
        if (ekran.sahne === 'envanter') {
          const yeniDizi = envanterHazirla();
          if (yeniDizi) sinirAyarla();
          if (yeniDizi || (r3.tuval.clientWidth >= ENV_ETIKET_PX && !r3.envSigmadi) !== r3.envEtiketli) etiketleriAyarla(ekran);
        }
        r3.yasak = null;                                // etiketlerin kaçındığı düğme alanları yeniden ölçülür
        if (!r3.oynadi) {
          // B1: geçiş sürerken boy değişti (pencere, telefonu döndürme): şimdiki yerden yeni hedefe, sıçramadan
          const h = kameraHedefi(ekran, r3.gorunusNo || 0), g = r3.kamGecis;
          if (!g) kameraGit(h, true);
          else if (g.p1.distanceTo(h.konum) > 0.5 || g.h1.distanceTo(h.hedef) > 0.5) {
            r3.kamGecis = { t0: performance.now(), p0: r3.kamera.position.clone(), h0: r3.kontrol.target.clone(), p1: h.konum.clone(), h1: h.hedef.clone() };
          }
        }
      }
      iste();
    }
    yay('boyut', {});
  }

  // ------------------------------------------------------------------ __sim (salt okunur; sınama ve ölçüm için)
  function gorunenler() {
    if (!r3 || !hazir || !ekran || ekran.sahne === 'gizli' || ekran.sahne === 'envanter' || !r3.kok.visible) return [];
    return r3.dugumler.filter((d) => d.nesne.visible).map((d) => d.ad);
  }
  function gorunenKablolar() {
    if (!r3 || !hazir || !ekran || ekran.sahne === 'gizli' || ekran.sahne === 'envanter' || !r3.kok.visible) return [];
    return r3.kablolar.filter((d) => d.nesne.visible && d.acikUni.value > 0.002).map((d) => d.ad);
  }
  const vurguAdlari = () => (r3 && r3.vurgu ? r3.vurgu.dugumler.map((d) => d.ad) : []);
  const rotorDurum = () => ({ rpm: rotor.rpm, aci: rotor.aci, donuyor: rotorDonmeli() });
  // F5b (sina-site.mjs SÖZLEŞME ÖNERİSİ): bileşenin o anki dünya konumu/dönüşü — _ic() olmadan sınanabilsin.
  // { konum [mm], donus [derece, Euler XYZ], dordey [x,y,z,w], gorunur } ya da null (model yok / bileşen yok / kablo).
  function konumAl(ad) {
    if (!r3 || !modelVar) return null;
    const d = r3.adla.get(String(ad));
    if (!d || d.tur !== 'bilesen') return null;
    d.nesne.updateWorldMatrix(true, false);
    const p = new T.Vector3(), q = new T.Quaternion(), s = new T.Vector3();
    d.nesne.matrixWorld.decompose(p, q, s);
    const e = new T.Euler().setFromQuaternion(q, 'XYZ');
    return { konum: [p.x, p.y, p.z], donus: [e.x / derece, e.y / derece, e.z / derece], dordey: [q.x, q.y, q.z, q.w],
      gorunur: !!d.nesne.visible };
  }
  // S9 (SINAMA devri, §9 S): bileşen/kablonun o anki çizim opaklığı (malzemelerin en küçüğü; tam görünür 1, soluk 0,3);
  // model yok ya da bilinmeyen ad → null
  function opaklikAl(ad) {
    if (!r3 || !modelVar) return null;
    const d = r3.adla.get(String(ad));
    if (!d || !d.mesh) return null;
    const m = [].concat(d.mesh.material);
    return Math.min(...m.map((x) => (x.transparent ? x.opacity : 1)));
  }
  // renderer.info özeti (bellek/temizlik sınaması): { geometri, doku, program } ya da null
  function bellekAl() {
    if (!r3 || !r3.renderer || !r3.renderer.info) return null;
    const i = r3.renderer.info;
    return { geometri: i.memory.geometries, doku: i.memory.textures, program: i.programs ? i.programs.length : null };
  }
  const sim = {};
  const al = (f) => ({ get: f, enumerable: true });
  Object.defineProperties(sim, {
    ekran: al(() => (ekran ? ekran.kimlik : null)),
    adim: al(() => (adimEkrani(ekran) ? ekran.no : null)),
    gorunenler: al(gorunenler),
    gorunen_kablolar: al(gorunenKablolar),
    vurgu: al(vurguAdlari),
    rotor: al(rotorDurum),
    kol: al(() => kopya(simKol)),
    ders: al(() => kopya(simDers)),
    hazir: al(() => !!hazirVeri),
    model: al(() => modelVar),
    anim: al(() => !!(r3 && r3.anim)),
    kamera: al(() => !!(r3 && r3.kamGecis)),
    tema: al(() => (temaKoyuMu() ? 'koyu' : 'acik')),
    az: al(() => az),
    hareket: al(() => (az ? 'azalt' : 'tam')),                                       // §9 H
    soluk: al(() => (r3 && modelVar ? r3.dugumler.concat(r3.kablolar).filter((d) => d.soluk).map((d) => d.ad) : [])),   // §9 S
    baglam: al(() => !!(r3 && !r3.kayip)),                                           // §9 D: WebGL bağlamı var mı
    hatalar: al(() => hatalar.slice()),
    hesap: al(() => simHesap),
    durum: { value: () => ({ ekran: sim.ekran, adim: sim.adim, gorunenler: gorunenler(), gorunen_kablolar: gorunenKablolar(),
      vurgu: vurguAdlari(), rotor: rotorDurum(), kol: kopya(simKol), ders: kopya(simDers), hazir: !!hazirVeri, model: modelVar,
      anim: sim.anim, kamera: sim.kamera, tema: sim.tema, az, hatalar: hatalar.slice() }), enumerable: true },
    konum: { value: konumAl, enumerable: true },
    opaklik: { value: opaklikAl, enumerable: true },
    bellek: { value: bellekAl, enumerable: true },
    _ic: { value: () => ({ r3, YEL: Y, YEL_MODEL: window.YEL_MODEL }) },
  });
  window.__sim = Object.freeze(sim);

  // ------------------------------------------------------------------ YELSITE (genel API; SOZLESME.md §5)
  window.YELSITE = Object.freeze({
    surum: 'yelsite-1',
    proje: PROJE, onek: ONEK, metin: metinAl,          // P1, P2 (SOZLESME-ONERI): ders.js ve kopru.js okur
    ekranKaydet,
    ekranGoster: (kimlik) => git(kimlik),
    ekran: () => (ekran ? ekran.kimlik : hashtenEkran() ? hashtenEkran().kimlik : null),
    ic: () => ({ T, r3, iste, rotor, rotorPozUygula }),   // D-gunes: Güneşi gezdir (gunes.js) için
    rotor: Object.freeze({
      hizAyarla: rotorHizAyarla,
      aci: () => rotor.aci,
      rpm: () => rotor.rpm,
    }),
    vurgula,
    kameraOdakla,
    olay: Object.freeze({ on: olayOn }),
    az: () => az,
    koyu: () => temaKoyuMu(),
    sakla: Object.freeze(sakla),
    duyur,
    hata,
    durumBildir(alan, nesne) {
      if (alan === 'kol') simKol = kopya(nesne);
      else if (alan === 'ders') simDers = kopya(nesne);
      else hata('durumBildir: bilinmeyen alan: ' + alan);
    },
    hesapKaydet(nesne) {
      if (!nesne || typeof nesne !== 'object') { hata('hesapKaydet: nesne değil'); return; }
      simHesap = Object.freeze(Object.assign({}, nesne));
    },
  });

  // ------------------------------------------------------------------ WebGL bağlam kaybı (§9 D, Ç1)
  let kayipOnce = null;                              // kayıptan önceki durum yazısı (geri gelince geri konur)
  function baglamKaybi(kayip) {
    if (!r3) return;
    if (kayip) {
      if (r3.kayip) return;
      r3.kayip = true;
      kayipOnce = { hidden: durumYazi.hidden, yazi: durumYazi.textContent };
      // S10 (kod Y3, Y4): site.css kayıpta tuvali, yön etiketlerini, ipucunu ve açı düğmelerini gizler; mesaj sahne zemininde
      uyg.dataset.baglam = 'yok';
      durumYazi.hidden = false;
      durumYazi.textContent = '3B görünüm durdu (ekran kartıyla bağlantı koptu). Biraz bekle; geri gelmezse sayfayı yenile. ' +
        'Yazılı adımlar panelde.';
      hata('sahne: WebGL bağlamı kayboldu');
      return;
    }
    if (!r3.kayip) return;
    r3.kayip = false;
    delete uyg.dataset.baglam;
    if (kayipOnce) { durumYazi.hidden = kayipOnce.hidden; durumYazi.textContent = kayipOnce.yazi; kayipOnce = null; }
    // three.js GPU kaynaklarını (tampon, doku, program) ilk çizimde yeniden yükler; silme rengi ve boy bizde
    r3.tuvalW = r3.tuvalH = 0;
    tuvalBoyu();
    sahneRenkleri();
    if (hazir && ekran) sahneEkran(false);
    iste();
  }

  // ------------------------------------------------------------------ başlangıç
  function baslat() {
    if (basladi) return;
    basladi = true;
    olcum.dcl = performance.now() - olcum.basla;
    if (!VERI_TAMAM) {
      // §9 D (Ç2): görünür, ne yapılacağını söyleyen mesaj; Başla kapalı kalır
      // P10 (SOZLESME-ONERI; Ortak 11-01 cevap 55): iletiler 'yetişkin' der (portal evde, yetişkinle kullanılır)
      const m = 'Bu sayfanın veri dosyası (veri.js) açılamadı ya da bozuk. Bir yetişkine haber ver.';
      // P4 (SOZLESME-ONERI, Ç M1): kılavuz yolu çıktı (bu sitede yok); veri yokken YEL.metin de yok, kanca çalışmaz
      $('giris-cumle').textContent = m;
      panel.textContent = m;
      durumYazi.hidden = false;
      durumYazi.textContent = 'Veri dosyası (veri.js) açılamadı.';
      $('basla').disabled = true;
      hata('veri: veri.js yüklenemedi ya da biçimi yel-veri-1 değil');
      hazirYay(false);
      return;
    }
    veriDenetle();
    cubukKur();
    olaylar();
    if (T && T.WebGLRenderer && T.OrbitControls) r3 = sahneKur();
    else {
      durumYazi.textContent = '3B görünüm açılamadı (vendor/three-paket.min.js yok).' + YAZILI;
      hata('sahne: three.js yüklenemedi');
    }
    if (r3) {
      // §9 D (Ç1): WebGL bağlamı kaybolunca görünür mesaj; geri gelince sahne (zemin rengi, boy, adım hâli) yeniden kurulur
      r3.tuval.addEventListener('webglcontextlost', (ev) => { ev.preventDefault(); baglamKaybi(true); });
      r3.tuval.addEventListener('webglcontextrestored', () => baglamKaybi(false));
      r3.kontrol.addEventListener('start', () => {
        r3.oynadi = true;
        r3.kamGecis = null;
        if (!sakla.al(ONEK + 'ipucu')) { sakla.yaz(ONEK + 'ipucu', '1'); ipucu.hidden = true; }
      });
      r3.kontrol.addEventListener('change', iste);
      sahneRenkleri();
    }
    if (window.ResizeObserver) new ResizeObserver(boyutla).observe(sahneEl);
    else window.addEventListener('resize', boyutla);
    ekranGoster(hashtenEkran());
    $('basla').disabled = false;                       // §9 D (Ç3): site hazır; erken tık kaybolmaz
    if (!r3) { hazirYay(false); return; }
    tuvalBoyu();
    // model betiği bu betikten ÖNCE çalıştı (SOZLESME.md §1.2): yoksa window.YEL_MODEL tanımsızdır. Ayrıştırma ilk
    // boyamadan sonra (panel önce görünsün).
    olcum.modelBetik = window.YEL_MODEL ? 1 : 0;
    setTimeout(modelYukle, 0);
  }
  siteEkranlariniKaydet();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', baslat);
  else {
    // defer betikleri DOMContentLoaded'dan önce çalışır (readyState 'interactive'); yine de geç yüklenirse
    document.addEventListener('DOMContentLoaded', baslat);
    window.addEventListener('load', baslat);
    if (document.readyState === 'complete') setTimeout(baslat, 0);
  }
})();
