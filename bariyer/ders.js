/* Yel değirmeni — ders ekranları (sözleşme: SOZLESME.md yelsite-1, §11).
 * Ekranlar: hedef, malzemeler, baglanti, kodu-yukle, kodu-kesfet, sen-yap, sinav, bitti.
 * Veri yalnız window.YEL'den (ders, kod, envanter, kullanim, ozet, kaynak, atif_html, atif_ogretmen_html,
 * kilavuz.bolumler.*.ogretmen_*) + varsa YEL_MODEL.atif
 * + sitenin kendi yazılım atfı (YAZILIM_ATIF, three.js).
 * Metin kuralı (§3.0): _html ile biten alan innerHTML, öbürleri textContent. Bu dosyada içerik metni yok;
 * yalnız arayüz sözcükleri (ETIKET) var. Global ad bırakmaz. */
(function () {
  'use strict';
  if (!window.YELSITE) return;                       // site.js yüklenemedi: sessizce çık (§1.2)
  const S = window.YELSITE;

  /* Arayüz sözcükleri (düğme, başlık, durum). İçerik değil; F5b gerekirse yalnız burayı değiştirir. */
  const ETIKET = {
    taslak: 'TASLAK',
    neOgrenecegiz: 'Ne öğreneceğiz?',
    lego: 'LEGO parçaları', elektronik: 'Elektronik ve basılı parçalar', kablo: 'Kablolar ve güç',
    modeldeYok: 'modelde yok',
    malzemeIpucu: 'Bir parçaya bas: 3B görünümde nerede olduğunu gösterir.',
    malzemeIpucuDar: ' Parçanın açıklaması da altında açılır.',
    ayrica: 'Ayrıca',
    hepsiniGoster: 'Bütün kabloları göster',
    baglantiIpucu: 'Bir bağlantıya bas: kablo 3B görünümde turuncu çizilir.',
    kart: 'Kart', fqbn: 'Kart kimliği (FQBN)', kutuphaneler: 'Kütüphaneler', surum: 'sürüm',
    kopyala: 'Kopyala', kopyalandi: 'Kod panoya kopyalandı.',
    secildi: 'Kod seçildi. Kopyalamak için Ctrl+C (Mac: Cmd+C) bas.',
    kodKutusu: 'Kodun tamamı',
    satir: 'Satır', acikla: 'açıklamayı aç', hepsiniAc: 'Hepsini aç', hepsiniKapat: 'Hepsini kapat',
    kesfetIpucu: 'Turuncu çizgili satırlara bas: ne yaptıklarını okursun.',
    acilan: (a, n) => a + ' / ' + n + ' satır açıldı',
    ipucu: 'İpucu', zorluk: 'Zorluk', zorlukAria: (z, n) => 'Zorluk ' + z + ' / ' + n,
    soru: 'Soru', kontrol: 'Kontrol et', secimYok: 'Önce bir seçenek seç.',
    dogru: 'Doğru!', yanlis: 'Olmadı.', dogruCevap: 'Doğru cevap: ',
    tekrar: 'Olmadı. Bir daha dene: başka bir şık seç.', goster: 'Cevabı göster',
    ikinciDeneme: ' (ikinci denemede)',
    grupBas: 'Kodun başı: ne yapar, hangi kavram', grupTanim: 'Kütüphaneler, ayarlar, değişkenler',
    grupSetup: 'setup(): kart açılınca bir kez', grupLoop: 'loop(): durmadan tekrarlanır', grupSenYap: 'Sen yap',
    grupOzet: (a, b, n) => 'satır ' + a + '–' + b + ', ' + n + ' açıklama',
    butunKod: (n) => 'Bütün kod (' + n + ' satır)',
    puan: (d, c, n) => 'Sonuç: ' + n + ' sorudan ' + c + ' tanesini cevapladın, ' + d + ' tanesi doğru.',
    bastan: 'Baştan çöz', oncekiSonuc: 'Mini sınav sonucun: ',
    dosyalar: 'Dosyalar', kilavuz: 'Yazılı kurulum kılavuzu', kodDosya: 'Kod', henuzYok: 'henüz yok',
    // P2 (SOZLESME-ONERI): Bitti özetinin başlığı modele göre (YEL.metin.ozet); yoksa yel'in sözü
    ozet: typeof S.metin === 'function' ? S.metin('ozet', 'Yel değirmenin') : 'Yel değirmenin',
    boy: 'Boyu (en × yükseklik × derinlik)', kanat: 'Kanat çapı', gobek: 'Göbek yüksekliği',
    parca: 'Parça sayısı', kutle: 'Kütlesi (hesap)', devrilme: 'Devrilme açısı (hesap)',
    parcaDetay: (p) => p.lego + ' LEGO, ' + p.basili + ' basılı, ' + p.elektronik + ' elektronik',
    kullanim: 'Kullanırken', merak: 'Merak köşesi', atif: 'Teşekkür ve kaynaklar', lisans: 'Lisans',
    kontrolBaslik: 'Kontrol', yanlisBaslik: 'Yanlış takarsan'
  };
  /* Sitenin kendi yazılım bileşeninin atfı (ders içeriği değil; S10/LISANS D1). three.js her durumda kullanılır,
   * model.js olsa da olmasa da görünür. Sürüm three.js'in koyduğu window.__THREE__'den (yoksa paket başlığındaki 186). */
  const YAZILIM_ATIF = {
    kisa: '3B görüntüyü three.js adlı ücretsiz bir program kütüphanesi çiziyor.',
    lisans: 'MIT',
    tam: (s) => '3B görünüm: three.js r' + s + ' (https://threejs.org), MIT Lisansı, Copyright © 2010-2026 three.js authors. ' +
      'Lisans metni site klasöründe: vendor/LISANS-three.txt. Bütün dış kaynakların listesi ve LEGO parçalarının başlık ' +
      've yazarları: vendor/LISANSLAR.txt.'
  };
  const SAKLA_SINAV = (typeof S.onek === 'string' ? S.onek : 'yel-sim-') + 'sinav';   // P1 (SOZLESME-ONERI)

  /* ------------------------------------------------------------ yardımcılar */
  function el(etiket, sinif, metin) {
    const e = document.createElement(etiket);
    if (sinif) e.className = sinif;
    if (metin !== undefined && metin !== null) e.textContent = String(metin);
    return e;
  }
  function htmlKoy(e, html) { e.innerHTML = html || ''; return e; }   // yalnız _html alanları (§3.0)
  function dizi(x) { return Array.isArray(x) ? x : []; }
  function sayiYaz(x) { return (typeof x === 'number' && isFinite(x)) ? String(x).replace('.', ',') : '—'; }
  let sayac = 0;
  function kimlik(on) { sayac += 1; return 'ders-' + on + '-' + sayac; }
  function taslakMi(m) { return typeof m === 'string' && /^TASLAK/.test(m); }

  /* Metin düğümü: TASLAK yer tutucusu ayrı bir sınıfla işaretlenir (§3.0: görünür kalsın). */
  function metin(etiket, sinif, m) {
    const e = el(etiket, sinif, m);
    if (taslakMi(m)) e.classList.add('ders-taslak-metin');
    return e;
  }

  /* Ekranın başına başlık + (taslak verideyse) TASLAK etiketi. */
  function baslik(panel, YEL, ctx, yazi, taslakAlan) {
    const ust = el('div', 'ders-ust');
    const h = metin('h2', 'ders-baslik', yazi || (ctx && ctx.ekran && ctx.ekran.ad) || '');
    ust.appendChild(h);
    const d = YEL.ders || {};
    const alanlar = dizi(d.taslak_alanlar);
    if (YEL.taslak === true || (taslakAlan && alanlar.indexOf(taslakAlan) >= 0)) {
      ust.appendChild(el('span', 'taslak ders-taslak', ETIKET.taslak));
    }
    panel.appendChild(ust);
    return ust;
  }

  function ipucuYaz(panel, m) { panel.appendChild(el('p', 'ders-ipucu', m)); }

  /* KILAVUZ.md bölümü kapalı kutuda: başlık düz metin, içerik yalnız _html alanından (§3.0) */
  function kilavuzKutu(panel, baslikYazi, parcalar, sinif) {
    const det = el('details', 'ders-kilavuz' + (sinif ? ' ' + sinif : ''));
    det.appendChild(el('summary', null, baslikYazi));
    const ic = el('div', 'icerik');
    parcalar.forEach((p) => {
      if (!p) return;
      if (p.baslik) ic.appendChild(el('h4', null, p.baslik));
      if (p.yazi) ic.appendChild(el('p', null, p.yazi));
      if (p.html) ic.appendChild(htmlKoy(el('div'), p.html));
      if (p.ogretmen) ic.appendChild(ogretmenKutu(p.ogretmen.baslik, p.ogretmen.html));
    });
    det.appendChild(ic);
    panel.appendChild(det);
    return det;
  }
  /* S11 sözleşme K: bölümün "Öğretmen için" bloğu (kimlik ↔ ad tabloları) çocuk tablosunun altında ayrı, kapalı kutuda.
   * summary "Öğretmen için" ile başlar (sınama bu kutuyu çocuk metninden ayırır; SOZLESME §S11). */
  function ogretmenKutu(baslikYazi, html) {
    const og = el('details', 'ders-ogretmen');
    og.appendChild(el('summary', null, baslikYazi));
    og.appendChild(htmlKoy(el('div', 'icerik'), html));
    return og;
  }
  function kilavuzBolumu(panel, YEL, anahtar, dikkatYeri) {
    const b = YEL.kilavuz && YEL.kilavuz.bolumler && YEL.kilavuz.bolumler[anahtar];
    if (!b || !b.html) return;
    const ogr = (b.ogretmen_baslik && b.ogretmen_html) ? { baslik: b.ogretmen_baslik, html: b.ogretmen_html } : null;
    if (!dikkatYeri) { kilavuzKutu(panel, b.baslik, [{ html: b.html, ogretmen: ogr }]); return; }
    // S9/İ4: bölümün kırmızı Dikkat kutuları (.dikkat) kapalı kutuda kalmasın: dikkatYeri'ne (ekranın üstü) taşınır
    const sablon = document.createElement('div');
    htmlKoy(sablon, b.html);
    const dikkatler = Array.prototype.slice.call(sablon.querySelectorAll('.dikkat'));
    dikkatler.forEach((d) => { d.parentNode.removeChild(d); d.classList.add('ders-dikkat-ust'); dikkatYeri.appendChild(d); });
    kilavuzKutu(panel, b.baslik, [{ html: sablon.innerHTML, ogretmen: ogr }]);
  }

  let dersDurum = { kopyala: null, kopyala_yol: null, sinav: null, baglanti: null, malzeme: null, kesfet: null };
  function bildir(ek) {
    dersDurum = Object.assign({}, dersDurum, ek);
    try { S.durumBildir('ders', dersDurum); } catch (e) { /* site.js eksikse sınama durumu yok, sayfa sürer */ }
  }

  /* sakla: değer dize olarak yazılır (site.js'in yaz'ı nesneyi nasıl saklarsa saklasın geri okunur) */
  function saklaAl(k) {
    try {
      const v = S.sakla && S.sakla.al(k);
      if (v === null || v === undefined) return null;
      return typeof v === 'string' ? JSON.parse(v) : v;
    } catch (e) { return null; }
  }
  function saklaYaz(k, v) {
    try { if (S.sakla) S.sakla.yaz(k, v === null ? null : JSON.stringify(v)); } catch (e) { /* özel pencere: yok say */ }
  }

  /* ------------------------------------------------------------ 1. hedef */
  function hedefCiz(panel, YEL, ctx) {
    const h = (YEL.ders && YEL.ders.hedef) || {};
    baslik(panel, YEL, ctx, h.baslik, 'hedef');
    if (h.cumle) panel.appendChild(metin('p', 'ders-giris', h.cumle));
    const liste = dizi(h.ne_ogrenecegiz);
    if (liste.length) {
      panel.appendChild(el('h3', null, ETIKET.neOgrenecegiz));
      const ul = el('ul', 'ders-kazanim');
      liste.forEach((m) => ul.appendChild(metin('li', null, m)));
      panel.appendChild(ul);
    }
    const yk = YEL.ders && YEL.ders.yetiskin_karti;
    if (yk && (yk.baslik || dizi(yk.maddeler).length)) {
      const det = el('details', 'ders-yetiskin');
      det.appendChild(metin('summary', null, yk.baslik || ''));
      const ic = el('div', 'icerik');
      const ul = el('ul');
      dizi(yk.maddeler).forEach((m) => ul.appendChild(metin('li', null, m)));
      ic.appendChild(ul);
      det.appendChild(ic);
      panel.appendChild(det);
    }
  }

  /* ------------------------------------------------------------ 2. malzemeler */
  function malzemelerCiz(panel, YEL, ctx) {
    baslik(panel, YEL, ctx, null, 'malzemeler');
    // Malzemeler = kılavuzun Adım 0'ı (Hazırlık): parçaları ayır, kabloları ölç (KILAVUZ.md, birebir)
    const kil = YEL.kilavuz || {};
    const hz = kil.hazirlik;
    if (hz && hz.talimat_html) {
      kilavuzKutu(panel, hz.baslik, [
        { yazi: hz.parcalar_satiri }, { html: hz.dikkat_html }, { html: hz.talimat_html },
        hz.kontrol_html ? { baslik: ETIKET.kontrolBaslik, html: hz.kontrol_html } : null,
        hz.yanlis_html ? { baslik: ETIKET.yanlisBaslik, html: hz.yanlis_html } : null
      ], 'ders-hazirlik');
    }
    // S10 (B15): dar ekranda 3B'de seçilebilen parçanın açıklaması yalnız seçilince görünür (ders.css .ders-malzeme-kisa);
    // geniş ekranda hepsi açık. Ekran okuyucu açıklamayı her durumda düğmenin tanımı olarak duyar (aria-describedby).
    const ip = el('p', 'ders-ipucu', ETIKET.malzemeIpucu);
    ip.appendChild(el('span', 'ders-dar-yalniz', ETIKET.malzemeIpucuDar));
    panel.appendChild(ip);
    const notAd = kimlik('malzeme-not');
    let notNo = 0;
    const env = dizi(YEL.envanter);
    const dersM = dizi(YEL.ders && YEL.ders.malzemeler);
    const notlar = {};                                // ders.malzemeler'in notu aynı adlı envanter satırına
    const eslesen = new Set();
    dersM.forEach((m, i) => {
      if (env.some((e) => e.ad === m.ad)) { eslesen.add(i); if (m.not) notlar[m.ad] = m.not; }
    });
    const dugmeler = [];
    function sec(dugme, satir) {
      dugmeler.forEach((b) => {
        b.setAttribute('aria-pressed', b === dugme ? 'true' : 'false');
        b.parentNode.classList.toggle('ders-acik', b === dugme);
      });
      const n = S.vurgula(['parca:' + satir.parca]);
      bildir({ malzeme: { parca: satir.parca, eslesen: n } });
    }
    ['lego', 'elektronik', 'kablo'].forEach((grup) => {
      const satirlar = env.filter((e) => e.grup === grup);
      if (!satirlar.length) return;
      panel.appendChild(el('h3', null, ETIKET[grup]));
      const ul = el('ul', 'ders-malzeme');
      satirlar.forEach((s) => {
        const li = el('li');
        const adet = el('span', 'ders-adet', s.adet !== null && s.adet !== undefined ? '× ' + s.adet : '');
        const renk = el('span', 'ders-renk');
        renk.setAttribute('aria-hidden', 'true');
        if (s.renk_hex) renk.style.setProperty('--ders-renk', s.renk_hex);
        else renk.classList.add('ders-renk-yok');
        if (s.modelde) {
          const b = el('button', 'ders-malzeme-dugme');
          b.type = 'button';
          b.setAttribute('aria-pressed', 'false');
          b.appendChild(renk);
          b.appendChild(el('span', 'ders-ad', s.ad));
          b.appendChild(adet);
          b.addEventListener('click', () => sec(b, s));
          dugmeler.push(b);
          li.appendChild(b);
        } else {
          const d = el('div', 'ders-malzeme-yazi');
          d.appendChild(renk);
          const ad = el('span', 'ders-ad', s.ad);
          // S10 kapanış (inceleme-cocuk N3): ad bu sözü zaten taşıyorsa ("…; modelde yok)") ikinci kez eklenmez
          if (s.ad.indexOf(ETIKET.modeldeYok) < 0) ad.appendChild(el('span', 'ders-soluk', ' (' + ETIKET.modeldeYok + ')'));
          d.appendChild(ad);
          d.appendChild(adet);
          li.appendChild(d);
        }
        if (notlar[s.ad]) {
          const np = metin('p', 'ders-not', notlar[s.ad]);
          if (s.modelde) {
            np.id = notAd + '-' + (++notNo);
            li.classList.add('ders-malzeme-kisa');
            li.firstChild.setAttribute('aria-describedby', np.id);
          }
          li.appendChild(np);
        }
        ul.appendChild(li);
      });
      panel.appendChild(ul);
    });
    const kalan = dersM.filter((m, i) => !eslesen.has(i));
    if (kalan.length) {
      panel.appendChild(el('h3', null, ETIKET.ayrica));
      const ul = el('ul', 'ders-malzeme ders-malzeme-ek');
      kalan.forEach((m) => {
        const li = el('li');
        const d = el('div', 'ders-malzeme-yazi');
        d.appendChild(metin('span', 'ders-ad', m.ad));
        if (m.adet !== null && m.adet !== undefined) d.appendChild(el('span', 'ders-adet', '× ' + m.adet));
        li.appendChild(d);
        if (m.not) li.appendChild(metin('p', 'ders-not', m.not));
        ul.appendChild(li);
      });
      panel.appendChild(ul);
    }
    // KILAVUZ.md: Adım 0'daki deneme ("Kurarken dene" satırı), aletler, yön sözcükleri, araçla aynı set, parça listesi
    if (kil.kurarken_dene_ekran && kil.kurarken_dene_ekran.malzemeler) {
      kilavuzKutu(panel, kil.kurarken_dene_baslik || '', [{ html: kil.kurarken_dene_ekran.malzemeler }]);
    }
    ['aletler', 'yon_sozcukleri', 'arac_seti', 'parca_listesi'].forEach((a) => kilavuzBolumu(panel, YEL, a));
  }

  /* ------------------------------------------------------------ 3. bağlantı */
  function baglantiCiz(panel, YEL, ctx) {
    baslik(panel, YEL, ctx, null, 'baglanti_adimlari');
    const dikkatYeri = el('div', 'ders-dikkat-yeri');                 // S9/İ4: kılavuzun Dikkat kutusu burada, açık
    panel.appendChild(dikkatYeri);
    ipucuYaz(panel, ETIKET.baglantiIpucu);
    const adimlar = dizi(YEL.ders && YEL.ders.baglanti_adimlari);
    const kabloAdlari = new Set(dizi(YEL.sahne && YEL.sahne.kablolar).map((k) => k.ad));
    const tumu = [];
    adimlar.forEach((a) => dizi(a.kablo).forEach((k) => { if (kabloAdlari.has(k) && tumu.indexOf(k) < 0) tumu.push(k); }));

    const hepsi = el('button', 'ders-ikincil', ETIKET.hepsiniGoster);
    hepsi.type = 'button';
    hepsi.setAttribute('aria-pressed', 'false');
    if (tumu.length) panel.appendChild(hepsi);

    const ol = el('ol', 'ders-baglanti');
    const dugmeler = [];
    function sec(i) {
      dugmeler.forEach((b, j) => {
        b.setAttribute('aria-pressed', j === i ? 'true' : 'false');
        b.parentNode.classList.toggle('ders-secili', j === i);
      });
      hepsi.setAttribute('aria-pressed', i === -1 ? 'true' : 'false');
      const adlar = i === -1 ? tumu : dizi(adimlar[i].kablo).filter((k) => kabloAdlari.has(k));
      let n = 0;
      if (adlar.length) {
        n = S.vurgula(adlar);
        try { S.kameraOdakla(adlar); } catch (e) { S.hata('ders: kameraOdakla: ' + e.message); }
      } else {
        S.vurgula(null);
        S.kameraOdakla(null);
      }
      bildir({ baglanti: { secili: i, kablolar: adlar.slice(), eslesen: n } });
    }
    adimlar.forEach((a, i) => {
      const li = el('li');
      const b = el('button', 'ders-baglanti-dugme');
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.appendChild(el('span', 'ders-no', String(i + 1)));
      // S9/İ9: numara yalnız rozette; başlıktaki "1. " öneki gösterilmez
      b.appendChild(metin('span', 'ders-baglanti-ad', String(a.baslik || '').replace(/^\s*\d+\s*[.)]\s*/, '')));
      b.addEventListener('click', () => sec(i));
      dugmeler.push(b);
      li.appendChild(b);
      if (a.aciklama) li.appendChild(metin('p', 'ders-aciklama', a.aciklama));
      const bilinmeyen = dizi(a.kablo).filter((k) => !kabloAdlari.has(k));
      if (bilinmeyen.length) S.hata('ders: baglanti kablo sahnede yok: ' + bilinmeyen.join(', '));
      if (a.kablo_metni) li.appendChild(metin('p', 'ders-soluk', a.kablo_metni));
      ol.appendChild(li);
    });
    panel.appendChild(ol);
    hepsi.addEventListener('click', () => sec(-1));
    // KILAVUZ.md "Kablo bağlantıları": yol/boy tablosu, notlar, Dikkat (birebir)
    kilavuzBolumu(panel, YEL, 'kablo_baglantilari', dikkatYeri);
    if (!dikkatYeri.childNodes.length) panel.removeChild(dikkatYeri);
  }

  /* ------------------------------------------------------------ 4. kodu yükle */
  let durumZaman = 0;
  function kopyalaKur(kodEl, durumEl, metinYaz) {
    function sonuc(yol, mesaj) {
      durumEl.textContent = '';
      // aynı yazı ikinci kez de duyurulsun: kısa boşluktan sonra yaz
      clearTimeout(durumZaman);
      durumZaman = setTimeout(() => { durumEl.textContent = mesaj; }, 30);
      bildir({ kopyala: yol === 'secim' ? 'secim' : 'pano', kopyala_yol: yol });
    }
    function sec() {
      try {
        const r = document.createRange();
        r.selectNodeContents(kodEl);
        const s = window.getSelection();
        s.removeAllRanges();
        s.addRange(r);
      } catch (e) { /* seçim de olmazsa yalnız yazı */ }
      kodEl.parentNode.focus();
      sonuc('secim', ETIKET.secildi);
    }
    function komutla() {                               // eski yol: gizli textarea + execCommand
      let ok = false;
      const ta = document.createElement('textarea');
      ta.value = metinYaz;
      ta.setAttribute('readonly', '');
      ta.className = 'ders-pano-yedek';
      document.body.appendChild(ta);
      try { ta.select(); ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }
    return function () {
      const api = navigator.clipboard && typeof navigator.clipboard.writeText === 'function';
      if (api) {
        navigator.clipboard.writeText(metinYaz).then(
          () => sonuc('api', ETIKET.kopyalandi),
          () => { if (komutla()) sonuc('komut', ETIKET.kopyalandi); else sec(); }
        );
      } else if (komutla()) sonuc('komut', ETIKET.kopyalandi);
      else sec();
    };
  }

  function koduYukleCiz(panel, YEL, ctx) {
    const d = YEL.ders || {};
    const kod = YEL.kod || {};
    baslik(panel, YEL, ctx, null, 'kodu_yukle');
    const adimlar = dizi(d.kodu_yukle && d.kodu_yukle.adimlar);
    if (adimlar.length) {
      const ol = el('ol', 'ders-adimlar');
      adimlar.forEach((m) => ol.appendChild(metin('li', null, m)));
      panel.appendChild(ol);
    }
    const bilgi = el('dl', 'ders-bilgi');
    function satir(etk, deger, kodMu) {
      if (deger === undefined || deger === null || deger === '') return;
      bilgi.appendChild(el('dt', null, etk));
      const dd = el('dd');
      if (kodMu) dd.appendChild(el('code', null, deger)); else dd.textContent = deger;
      bilgi.appendChild(dd);
    }
    satir(ETIKET.kart, kod.kart);
    satir(ETIKET.fqbn, kod.fqbn, true);
    const kut = dizi(kod.kutuphaneler);
    if (kut.length) {
      bilgi.appendChild(el('dt', null, ETIKET.kutuphaneler));
      kut.forEach((k) => bilgi.appendChild(el('dd', null, k.ad + (k.surum ? ' (' + ETIKET.surum + ' ' + k.surum + ')' : ''))));
    }
    if (bilgi.childNodes.length) panel.appendChild(bilgi);
    // S9: KILAVUZ "Kurarken dene" tablosunda "Ne zaman = Kodu yükle" satırı (kol yönü denemesi)
    const kil = YEL.kilavuz || {};
    if (kil.kurarken_dene_ekran && kil.kurarken_dene_ekran['kodu-yukle']) {
      kilavuzKutu(panel, kil.kurarken_dene_baslik || '', [{ html: kil.kurarken_dene_ekran['kodu-yukle'] }]);
    }

    const kutu = el('div', 'ders-kod');
    const bas = el('div', 'ders-kod-bas');
    bas.appendChild(el('span', 'ders-kod-ad', kod.dosya_adi || ''));
    const kop = el('button', 'ders-kopyala', ETIKET.kopyala);
    kop.type = 'button';
    kop.id = 'ders-kopyala';
    bas.appendChild(kop);
    kutu.appendChild(bas);
    const pre = el('pre', 'ders-kod-govde');
    pre.tabIndex = 0;                                   // yatay kayan bölge klavyeyle kaydırılabilsin
    pre.setAttribute('aria-label', ETIKET.kodKutusu + (kod.dosya_adi ? ': ' + kod.dosya_adi : ''));
    pre.setAttribute('data-klavye', 'yerel');           // ← → kodu kaydırır, ekran değiştirmez (§9)
    const code = el('code', null, kod.metin || '');
    pre.appendChild(code);
    kutu.appendChild(pre);
    const durum = el('p', 'ders-durum');
    durum.setAttribute('role', 'status');
    durum.id = 'ders-kopyala-durum';
    kutu.appendChild(durum);
    panel.appendChild(kutu);
    kop.addEventListener('click', kopyalaKur(code, durum, kod.metin || ''));
  }

  /* ------------------------------------------------------------ 5. kodu keşfet */
  function koduKesfetCiz(panel, YEL, ctx) {
    const kod = YEL.kod || {};
    const ctl = dizi(YEL.ders && YEL.ders.ctlLines);
    baslik(panel, YEL, ctx, null, 'ctlLines');
    ipucuYaz(panel, ETIKET.kesfetIpucu);
    const satirlar = dizi(kod.satirlar);
    const acik = {};                                  // satir_no → ctlLines öğesi
    ctl.forEach((c) => {
      const n = c.satir_no;
      if (!(n >= 1 && n <= satirlar.length)) { S.hata('ders: ctlLines satır yok: ' + n); return; }
      if (satirlar[n - 1] !== c.kod) S.hata('ders: ctlLines satır uyuşmuyor: ' + n);
      acik[n] = c;
    });
    const toplam = Object.keys(acik).length;
    const arac = el('div', 'ders-arac');
    const hep = el('button', 'ders-ikincil', ETIKET.hepsiniAc);
    hep.type = 'button';
    const say = el('span', 'ders-soluk ders-sayac');
    say.setAttribute('aria-live', 'polite');
    arac.appendChild(hep);
    arac.appendChild(say);
    if (toplam) panel.appendChild(arac);

    const dugmeler = [];
    const gorulen = new Set();
    const gruplar = [];
    function sayYaz() {
      say.textContent = ETIKET.acilan(gorulen.size, toplam);
      const hepsiAcik = dugmeler.length && dugmeler.every((b) => b.getAttribute('aria-expanded') === 'true');
      hep.textContent = hepsiAcik ? ETIKET.hepsiniKapat : ETIKET.hepsiniAc;
      bildir({ kesfet: { acilan: gorulen.size, toplam: toplam } });
    }
    function ac(b, acilsin) {
      b.setAttribute('aria-expanded', acilsin ? 'true' : 'false');
      document.getElementById(b.getAttribute('aria-controls')).hidden = !acilsin;
      b.parentNode.classList.toggle('ders-acik', acilsin);
      if (acilsin) gorulen.add(b.dataset.satir);
    }
    // S9/B15: açıklamalı satırlar kodun bölümlerine göre katlanır kutularda (kodun başı ve loop() açık);
    // kodun tamamı en altta kapalı "Bütün kod" kutusunda. Bölüm sınırları kodun kendisinden (#include, setup, loop, SEN YAP).
    const isaretler = [[0, ETIKET.grupBas, true]];
    [[/^\s*#include\b/, ETIKET.grupTanim, false], [/^\s*void\s+setup\s*\(/, ETIKET.grupSetup, false],
      [/^\s*void\s+loop\s*\(/, ETIKET.grupLoop, true], [/^\s*\/\/\s*-+\s*SEN YAP/i, ETIKET.grupSenYap, true]].forEach(([re, ad, acikMi]) => {
      const i = satirlar.findIndex((x) => re.test(x));
      if (i > isaretler[isaretler.length - 1][0]) isaretler.push([i, ad, acikMi]);
    });
    isaretler.forEach(([bas, ad, acikMi], gi) => {
      const son = gi + 1 < isaretler.length ? isaretler[gi + 1][0] - 1 : satirlar.length - 1;   // 0 tabanlı, dahil
      const nolar = [];
      for (let n = bas + 1; n <= son + 1; n += 1) if (acik[n]) nolar.push(n);
      if (!nolar.length) return;
      const det = el('details', 'ders-kod-grup');
      det.open = acikMi;
      const sm = el('summary', null, ad);
      sm.appendChild(el('span', 'ders-soluk ders-grup-ozet', ETIKET.grupOzet(bas + 1, son + 1, nolar.length)));
      det.appendChild(sm);
      const ol = el('ol', 'ders-satirlar');
      ol.setAttribute('aria-label', ad);
      nolar.forEach((n) => {
        const li = el('li', 'ders-satir ders-satir-acik-olur');
        li.value = n;
        const no = el('span', 'ders-satir-no', String(n));
        no.setAttribute('aria-hidden', 'true');
        const b = el('button', 'ders-satir-dugme');
        b.type = 'button';
        const aid = kimlik('aciklama');
        b.setAttribute('aria-expanded', 'false');
        b.setAttribute('aria-controls', aid);
        b.dataset.satir = String(n);
        b.appendChild(no);
        b.appendChild(el('code', 'ders-satir-kod', satirlar[n - 1]));
        b.appendChild(el('span', 'gizli', ' — ' + ETIKET.satir + ' ' + n + ', ' + ETIKET.acikla));
        b.addEventListener('click', () => { ac(b, b.getAttribute('aria-expanded') !== 'true'); sayYaz(); });
        dugmeler.push(b);
        li.appendChild(b);
        const a = metin('p', 'ders-satir-aciklama', acik[n].aciklama || '');
        a.id = aid;
        a.hidden = true;
        li.appendChild(a);
        ol.appendChild(li);
      });
      det.appendChild(ol);
      panel.appendChild(det);
      gruplar.push(det);
    });
    // kodun tamamı (açıklamasız satırlar dahil), kapalı kutuda; açıklamalı satırlar işaretli
    if (satirlar.length) {
      const det = el('details', 'ders-kod-grup ders-butun-kod');
      det.appendChild(el('summary', null, ETIKET.butunKod(satirlar.length)));
      const ol = el('ol', 'ders-satirlar');
      ol.setAttribute('aria-label', kod.dosya_adi || '');
      satirlar.forEach((x, i) => {
        const n = i + 1;
        const li = el('li', 'ders-satir' + (acik[n] ? ' ders-satir-isaretli' : ''));
        li.value = n;
        const d = el('div', 'ders-satir-duz');
        const no = el('span', 'ders-satir-no', String(n));
        no.setAttribute('aria-hidden', 'true');
        d.appendChild(no);
        d.appendChild(el('code', 'ders-satir-kod', x === '' ? ' ' : x));
        li.appendChild(d);
        ol.appendChild(li);
      });
      det.appendChild(ol);
      panel.appendChild(det);
    }
    hep.addEventListener('click', () => {
      const hepsiAcik = dugmeler.every((b) => b.getAttribute('aria-expanded') === 'true');
      dugmeler.forEach((b) => ac(b, !hepsiAcik));
      if (!hepsiAcik) gruplar.forEach((d) => { d.open = true; });
      sayYaz();
    });
    if (toplam) sayYaz();
  }

  /* ------------------------------------------------------------ 6. sen yap */
  function senYapCiz(panel, YEL, ctx) {
    baslik(panel, YEL, ctx, null, 'sen_yap');
    const gorevler = dizi(YEL.ders && YEL.ders.sen_yap);
    const enCok = gorevler.reduce((m, g) => Math.max(m, g.zorluk || 0), 3);
    const kap = el('div', 'ders-kartlar');
    gorevler.forEach((g) => {
      const k = el('article', 'ders-kart');
      const hid = kimlik('gorev');
      k.setAttribute('aria-labelledby', hid);
      const ust = el('div', 'ders-kart-ust');
      const h = metin('h3', null, g.baslik || '');
      h.id = hid;
      ust.appendChild(h);
      if (g.zorluk) {
        const z = el('span', 'ders-zorluk');
        z.setAttribute('role', 'img');
        z.setAttribute('aria-label', ETIKET.zorlukAria(g.zorluk, enCok));
        z.title = ETIKET.zorlukAria(g.zorluk, enCok);
        for (let i = 1; i <= enCok; i += 1) z.appendChild(el('span', i <= g.zorluk ? 'ders-zorluk-dolu' : 'ders-zorluk-bos'));
        ust.appendChild(z);
      }
      k.appendChild(ust);
      if (g.gorev) k.appendChild(metin('p', null, g.gorev));
      if (g.ipucu) {
        const det = el('details', 'ders-ipucu-ac');
        det.appendChild(el('summary', null, ETIKET.ipucu));
        const ic = el('div', 'icerik');
        ic.appendChild(metin('p', null, g.ipucu));
        det.appendChild(ic);
        k.appendChild(det);
      }
      kap.appendChild(k);
    });
    panel.appendChild(kap);
  }

  /* ------------------------------------------------------------ 7. mini sınav */
  function sinavCiz(panel, YEL, ctx) {
    baslik(panel, YEL, ctx, null, 'sinav');
    const sorular = dizi(YEL.ders && YEL.ders.sinav);
    const n = sorular.length;
    const onceki = saklaAl(SAKLA_SINAV);
    // S9/B14: her soruda iki deneme. ilkYanlis[i]: ilk denemedeki yanlış şık (yoksa null); goster[i]: "Cevabı göster"e basıldı.
    // kontrol[i] = soru bitti (doğru, ikinci yanlış ya da cevap gösterildi). Sürüm 1 kaydı da okunur (ilkYanlis/goster boş).
    const bos = () => sorular.map(() => null);
    const st = (onceki && onceki.toplam === n && Array.isArray(onceki.cevaplar) && onceki.cevaplar.length === n)
      ? { cevaplar: onceki.cevaplar.slice(), kontrol: dizi(onceki.kontrol).slice(0, n),
        ilkYanlis: dizi(onceki.ilkYanlis).length === n ? onceki.ilkYanlis.slice() : bos(),
        goster: dizi(onceki.goster).length === n ? onceki.goster.slice() : sorular.map(() => false) }
      : { cevaplar: bos(), kontrol: sorular.map(() => false), ilkYanlis: bos(), goster: sorular.map(() => false) };
    while (st.kontrol.length < n) st.kontrol.push(false);
    const ad = kimlik('sinav');
    const parcalar = [];

    function ozet() {
      let cevaplanan = 0, dogru = 0;
      sorular.forEach((s, i) => {
        if (st.kontrol[i]) { cevaplanan += 1; if (st.cevaplar[i] === s.dogru && !st.goster[i]) dogru += 1; }
      });
      return { cevaplanan, dogru, toplam: n };
    }
    function kaydet() {
      const o = ozet();
      saklaYaz(SAKLA_SINAV, { surum: 2, toplam: n, cevaplar: st.cevaplar, kontrol: st.kontrol, ilkYanlis: st.ilkYanlis,
        goster: st.goster, cevaplanan: o.cevaplanan, dogru: o.dogru });
      bildir({ sinav: o });
      sonucEl.textContent = o.cevaplanan ? ETIKET.puan(o.dogru, o.cevaplanan, n) : '';
      bastan.hidden = !(o.cevaplanan || st.ilkYanlis.some((x) => x !== null));
    }

    function soruGoster(i, duyur) {
      const p = parcalar[i];
      const s = sorular[i];
      const bitti = st.kontrol[i];
      const ilk = st.ilkYanlis[i];
      const ikinciDeneme = !bitti && ilk !== null && ilk !== undefined;
      p.radyolar.forEach((r, j) => {
        r.checked = st.cevaplar[i] === j;
        // S10 (S9 inceleme-cocuk Y3): ilk denemedeki yanlış şık kapanır; "başka bir şık seç" sözü tutulur
        r.disabled = bitti || (ikinciDeneme && j === ilk);
        const lab = r.parentNode;
        lab.classList.toggle('ders-sec-dogru', bitti && j === s.dogru);
        lab.classList.toggle('ders-sec-yanlis', (bitti && j === st.cevaplar[i] && j !== s.dogru) || j === ilk);
        lab.classList.toggle('ders-sec-denendi', ikinciDeneme && j === ilk);
      });
      p.dugme.disabled = bitti;
      p.goster.hidden = !ikinciDeneme;
      p.kutu.classList.toggle('ders-cevaplandi', bitti);
      p.kutu.classList.toggle('ders-ikinci', ikinciDeneme);
      p.sonuc.className = 'ders-sonuc';
      if (!bitti) {
        if (ikinciDeneme) {
          p.sonuc.classList.add('ders-sonuc-uyari');
          if (duyur || !p.sonuc.textContent) p.sonuc.textContent = ETIKET.tekrar;
        } else if (!duyur) p.sonuc.textContent = '';
        return;
      }
      const dogruMu = st.cevaplar[i] === s.dogru && !st.goster[i];
      p.sonuc.classList.add(dogruMu ? 'ders-sonuc-dogru' : 'ders-sonuc-yanlis');
      p.sonuc.textContent = '';
      const dogruMetni = ETIKET.dogruCevap + (dizi(s.secenekler)[s.dogru] || '');
      p.sonuc.appendChild(el('strong', null, dogruMu ? ETIKET.dogru + (ilk !== null && ilk !== undefined ? ETIKET.ikinciDeneme : '')
        : st.goster[i] ? dogruMetni : ETIKET.yanlis + ' ' + dogruMetni));
      if (s.gerekce) {
        p.sonuc.appendChild(document.createTextNode(' '));
        p.sonuc.appendChild(metin('span', 'ders-gerekce', s.gerekce));
      }
    }
    function bitir(i, fs) {
      st.kontrol[i] = true;
      soruGoster(i, true);
      kaydet();
      // odak devre dışı kalan düğmede kalmasın: sonucun bulunduğu soruya
      fs.tabIndex = -1;
      fs.focus({ preventScroll: true });
    }

    sorular.forEach((s, i) => {
      const fs = el('fieldset', 'ders-soru');
      const lg = el('legend');
      lg.appendChild(el('span', 'ders-soru-no', ETIKET.soru + ' ' + (i + 1) + ' / ' + n));
      lg.appendChild(metin('span', 'ders-soru-metin', s.soru || ''));
      fs.appendChild(lg);
      const secs = dizi(s.secenekler);
      if (!(s.dogru >= 0 && s.dogru < secs.length)) S.hata('ders: sinav dogru indeksi geçersiz: soru ' + (i + 1));
      const grup = el('div', 'ders-secenekler');
      const radyolar = [];
      secs.forEach((m, j) => {
        const lab = el('label', 'ders-secenek');
        const r = el('input');
        r.type = 'radio';
        r.name = ad + '-' + i;
        r.value = String(j);
        r.addEventListener('change', () => {
          st.cevaplar[i] = j;
          if (st.ilkYanlis[i] === null || st.ilkYanlis[i] === undefined) parcalar[i].sonuc.textContent = '';
        });
        lab.appendChild(r);
        lab.appendChild(metin('span', null, m));
        grup.appendChild(lab);
        radyolar.push(r);
      });
      fs.appendChild(grup);
      const satir = el('div', 'ders-soru-alt');
      const b = el('button', 'ders-kontrol', ETIKET.kontrol);
      b.type = 'button';
      satir.appendChild(b);
      const g = el('button', 'ders-ikincil ders-goster', ETIKET.goster);
      g.type = 'button';
      g.hidden = true;
      satir.appendChild(g);
      fs.appendChild(satir);
      const sonuc = el('p', 'ders-sonuc');
      sonuc.setAttribute('role', 'status');
      fs.appendChild(sonuc);
      parcalar.push({ kutu: fs, radyolar, dugme: b, goster: g, sonuc });
      b.addEventListener('click', () => {
        const c = st.cevaplar[i];
        const ilk = st.ilkYanlis[i];
        if (c === null || c === undefined) {
          sonuc.className = 'ders-sonuc ders-sonuc-uyari';
          sonuc.textContent = ETIKET.secimYok;
          const ilkAcik = radyolar.find((r) => !r.disabled);
          if (ilkAcik) ilkAcik.focus();
          return;
        }
        if (ilk !== null && ilk !== undefined && c === ilk) {   // kapalı şık bir yoldan yine seçili kalırsa sayılmaz
          st.cevaplar[i] = null;
          soruGoster(i, true);
          const ilkAcik = radyolar.find((r) => !r.disabled);
          if (ilkAcik) ilkAcik.focus();
          return;
        }
        if (c === s.dogru || (ilk !== null && ilk !== undefined)) { bitir(i, fs); return; }
        // ilk yanlış: cevap açılmaz, ikinci deneme hakkı
        st.ilkYanlis[i] = c;
        st.cevaplar[i] = null;
        soruGoster(i, true);
        kaydet();
        const ilkAcik = radyolar.find((r) => !r.disabled);
        if (ilkAcik) ilkAcik.focus();
      });
      g.addEventListener('click', () => {
        st.goster[i] = true;
        bitir(i, fs);
      });
      panel.appendChild(fs);
    });

    const alt = el('div', 'ders-sinav-alt');
    const sonucEl = el('p', 'ders-sinav-sonuc');
    sonucEl.setAttribute('role', 'status');
    alt.appendChild(sonucEl);
    const bastan = el('button', 'ders-ikincil', ETIKET.bastan);
    bastan.type = 'button';
    bastan.hidden = true;
    alt.appendChild(bastan);
    panel.appendChild(alt);
    bastan.addEventListener('click', () => {
      st.cevaplar = bos();
      st.kontrol = sorular.map(() => false);
      st.ilkYanlis = bos();
      st.goster = sorular.map(() => false);
      sorular.forEach((s, i) => soruGoster(i, false));
      kaydet();
      if (parcalar[0] && parcalar[0].radyolar[0]) parcalar[0].radyolar[0].focus();
    });

    sorular.forEach((s, i) => soruGoster(i, false));
    const o = ozet();
    sonucEl.textContent = o.cevaplanan ? ETIKET.puan(o.dogru, o.cevaplanan, n) : '';
    bastan.hidden = !(o.cevaplanan || st.ilkYanlis.some((x) => x !== null));
    bildir({ sinav: o });
  }

  /* ------------------------------------------------------------ 8. bitti */
  function bittiCiz(panel, YEL, ctx) {
    baslik(panel, YEL, ctx, null, null);
    const oz = YEL.ozet || {};
    const satirlar = [];
    if (Array.isArray(oz.boy_mm)) satirlar.push([ETIKET.boy, oz.boy_mm.map(sayiYaz).join(' × ') + ' mm']);
    if (oz.kanat_capi_mm !== undefined) satirlar.push([ETIKET.kanat, sayiYaz(oz.kanat_capi_mm) + ' mm']);
    if (oz.gobek_yuksekligi_mm !== undefined) satirlar.push([ETIKET.gobek, sayiYaz(oz.gobek_yuksekligi_mm) + ' mm']);
    if (oz.parca_sayisi) satirlar.push([ETIKET.parca, ETIKET.parcaDetay(oz.parca_sayisi)]);
    if (oz.kutle_g !== undefined) satirlar.push([ETIKET.kutle, sayiYaz(oz.kutle_g) + ' g']);
    if (oz.devrilme_acisi_derece !== undefined) satirlar.push([ETIKET.devrilme, sayiYaz(oz.devrilme_acisi_derece) + '°']);
    if (satirlar.length) {
      panel.appendChild(el('h3', null, ETIKET.ozet));
      const dl = el('dl', 'ders-bilgi');
      satirlar.forEach(([a, b]) => { dl.appendChild(el('dt', null, a)); dl.appendChild(el('dd', null, b)); });
      panel.appendChild(dl);
    }
    const sinav = saklaAl(SAKLA_SINAV);
    if (sinav && sinav.cevaplanan) {
      panel.appendChild(el('p', 'ders-vurgulu', ETIKET.oncekiSonuc + sinav.dogru + ' / ' + sinav.toplam));
    }

    // dosyalar: dış bağlantı yok, site taşınabilir (§11) → yol düz metin
    const kay = YEL.kaynak || {};
    const dosyalar = [];
    if (kay.kilavuz && kay.kilavuz.yol) dosyalar.push([ETIKET.kilavuz, kay.kilavuz.yol, kay.kilavuz.var]);
    const kodYol = (YEL.kod && YEL.kod.yol) || (kay.kod && kay.kod.yol);
    if (kodYol) dosyalar.push([ETIKET.kodDosya, kodYol, kay.kod ? kay.kod.var : undefined]);
    if (dosyalar.length) {
      panel.appendChild(el('h3', null, ETIKET.dosyalar));
      const ul = el('ul', 'ders-dosyalar');
      dosyalar.forEach(([a, yol, var_]) => {
        const li = el('li');
        li.appendChild(el('span', null, a + ': '));
        li.appendChild(el('code', null, yol));
        if (var_ === false) li.appendChild(el('span', 'ders-soluk', ' (' + ETIKET.henuzYok + ')'));
        ul.appendChild(li);
      });
      panel.appendChild(ul);
    }

    const kul = dizi(YEL.kullanim);
    if (kul.length) {
      const det = el('details', 'ders-kullanim');
      det.open = true;
      det.appendChild(el('summary', null, ETIKET.kullanim));
      const ic = el('div', 'icerik');
      const ul = el('ul');
      kul.forEach((m) => ul.appendChild(metin('li', null, m)));
      ic.appendChild(ul);
      det.appendChild(ic);
      panel.appendChild(det);
    }

    const merak = dizi(YEL.ders && YEL.ders.merak_kosesi);
    if (merak.length) {                                  // S9/B15: telefonda uzun ekran → katlanır kutu
      const det = el('details', 'ders-merak-kutu');
      det.appendChild(el('summary', null, ETIKET.merak));
      const ul = el('ul', 'ders-merak');
      merak.forEach((m) => ul.appendChild(metin('li', null, m)));
      det.appendChild(ul);
      panel.appendChild(det);
    }

    // atıf (S11 sözleşme A, N5): çocuk kutusunda yalnız kısa sade teşekkür — KILAVUZ'un çocuk maddeleri (YEL.atif_html),
    // model.js'in LDraw ve Deneyap kısa tümceleri, three.js'in kısa tümcesi; lisans adı, sürüm, URL yok. Tam hukuki atıf
    // (YEL.atif_ogretmen_html: LDraw lisansları, LEGO® ticari marka feragati, Deneyap feragati; model.js'in tam metinleri;
    // three.js MIT) "Öğretmen için" kapalı kutusunda. Atıf sayfadan kalkmaz, yalnız yeri değişir.
    const atifKap = el('details', 'ders-atif');           // S9/B15: katlanır kutu
    atifKap.appendChild(el('summary', null, ETIKET.atif));
    const tam = el('ul', 'ders-atif-tam');
    if (YEL.atif_html) {
      const h = htmlKoy(el('div', 'ders-atif-html'), YEL.atif_html);
      // S9/İ10 (eski veri.js): "Öğretmen için:" maddesi çocuk listesinde kalmaz
      [...h.querySelectorAll('li')].forEach((li) => { if (/^Öğretmen için:/.test(li.textContent.trim())) tam.appendChild(li); });
      atifKap.appendChild(h);
    }
    if (YEL.atif_ogretmen_html) {
      const h = htmlKoy(el('div'), YEL.atif_ogretmen_html);
      [...h.querySelectorAll('li')].forEach((li) => tam.appendChild(li));
    }
    const ma = window.YEL_MODEL && Array.isArray(window.YEL_MODEL.atif) ? window.YEL_MODEL.atif : [];
    const ul = el('ul', 'ders-atif-liste');                // S10: model.js yokken de var (three.js satırı)
    const COCUK_KAPSAM = ['ldraw', 'deneyap'];             // teşekkür: parça biçimlerini veren kaynaklar
    {
      ma.forEach((a) => {
        if (a.kisa && COCUK_KAPSAM.indexOf(a.kapsam) >= 0) ul.appendChild(el('li', null, a.kisa));
        const t = el('li');                                // öğretmene: tam metin, yazarlar, URL, lisans
        t.appendChild(el('span', null, a.metin || a.kisa || ''));
        if (dizi(a.yazarlar).length) t.appendChild(el('span', 'ders-soluk', ' — ' + a.yazarlar.join(', ')));
        if (a.url) { t.appendChild(document.createTextNode(' · ')); t.appendChild(el('code', null, a.url)); }
        if (a.lisans) t.appendChild(el('span', null, ' · ' + ETIKET.lisans + ': ' + a.lisans));
        tam.appendChild(t);
      });
      ul.appendChild(el('li', null, YAZILIM_ATIF.kisa));
      tam.appendChild(el('li', null, YAZILIM_ATIF.tam(String(window.__THREE__ || '186').replace(/^r/, ''))));
      atifKap.appendChild(ul);
    }
    if (tam.childNodes.length) {
      const og = el('details', 'ders-atif-ogretmen');
      // P10 (SOZLESME-ONERI; Ortak 11-01 cevap 55): kutunun adı 'Yetişkin için', içerik aynı
      og.appendChild(el('summary', null, 'Yetişkin için: lisans ve kaynak ayrıntısı'));
      og.appendChild(tam);
      atifKap.appendChild(og);
    }
    if (atifKap.childNodes.length > 1) panel.appendChild(atifKap);
  }

  /* ------------------------------------------------------------ kayıt (§11: 8 ekran) */
  function sarmala(kimlikAd, ciz) {
    return function (panelEl, YEL, ctx) {
      // yalnız panelEl'in İÇİNE yazılır (§6.1 dokunma kuralı): kendi kabımız
      const kap = el('div', 'ders-panel ders-ekran-' + kimlikAd);
      panelEl.appendChild(kap);
      ciz(kap, YEL || {}, ctx || {});
    };
  }
  function birak() {
    clearTimeout(durumZaman);
    // panel site.js tarafından boşaltılır; vurgu ve kamera ekran değişince site.js'te sıfırlanır (§5)
  }
  const EKRANLAR = {
    'hedef': hedefCiz,
    'malzemeler': malzemelerCiz,
    'baglanti': baglantiCiz,
    'kodu-yukle': koduYukleCiz,
    'kodu-kesfet': koduKesfetCiz,
    'sen-yap': senYapCiz,
    'sinav': sinavCiz,
    'bitti': bittiCiz
  };
  // P3 (SOZLESME-ONERI): yalnız YEL.ekranlar'da olan ekranlar kaydedilir. Montaj akışında hedef, kodu-yukle,
  // kodu-kesfet, sen-yap, sinav yok; süzgeçsiz her biri __sim.hatalar'a "bilinmeyen ekran" yazardı (O1 koşu A).
  const VERIDEKI = new Set(((window.YEL && Array.isArray(window.YEL.ekranlar)) ? window.YEL.ekranlar : [])
    .map((e) => e && e.kimlik));
  Object.keys(EKRANLAR).forEach((k) => {
    if (!VERIDEKI.has(k)) return;
    S.ekranKaydet(k, {
      ciz: sarmala(k, EKRANLAR[k]),
      birak: birak
    });
  });
})();
