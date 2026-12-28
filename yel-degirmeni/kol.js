/* kol.js — "Dene" ekranı: sanal kumanda kolu, hız/yön formülü, kanat (rotor) sürme, sanal Seri Monitör, rüzgâr modu.
   Sözleşme: SOZLESME.md §5 (YELSITE), §6.1 (dokunma kuralı), §10 (formül ve hız). Sahip: F5a/kol-demo.
   Kural: sayılar yalnız YEL.kod.sabitler / YEL.kol / YEL.motor'dan; düz metin yalnız textContent ile. Global bırakmaz. */
(function () {
  'use strict';
  if (!window.YELSITE) return;
  const S = window.YELSITE;

  // ---------------------------------------------------------------- formül: .ino'nun BİREBİR JS eşi (saf)
  // Deneyap çekirdeği WMath.cpp map(): C long, sıfıra doğru kesen tamsayı bölmesi; payda 0 ise -1.
  function map(x, a, b, c, d) {
    if (b === a) return -1;
    return Math.trunc((x - a) * (d - c) / (b - a)) + c;
  }
  function constrain(x, a, b) { return x < a ? a : x > b ? b : x; }
  function sabitler() { return window.YEL.kod.sabitler; }   // her çağrıda okunur (sınama sabitleri değiştirebilir)

  // F5b/K1: yön .ino'daki gibi SAYI (int yon: 1 ileri, 0 geri; ölü bölgede 1, hız 0). Görünen yazı ayrı alanda:
  // yon_yazi = .ino'nun Seri yazısı (hiz == 0 → "dur", yon == 1 → "ileri", değilse "geri"; YEL.kod.seri_yon).
  function yonYazi(hiz, yon) {
    const w = (window.YEL.kod && window.YEL.kod.seri_yon) || { dur: 'dur', ileri: 'ileri', geri: 'geri' };
    return hiz === 0 ? w.dur : yon === 1 ? w.ileri : w.geri;
  }
  function hizYon(y) {                                      // y: 0..1023 tamsayı
    const s = sabitler();
    let hiz = 0, yon = 1;
    if (y > s.ileriEsik) { hiz = constrain(map(y, s.ileriEsik, s.kolIleriUc, 0, s.maxHiz), 0, s.maxHiz); yon = 1; }
    else if (y < s.geriEsik) { hiz = constrain(map(y, s.geriEsik, s.kolGeriUc, 0, s.maxHiz), 0, s.maxHiz); yon = 0; }
    if (y === 0) hiz = 0;   // .ino (S10/K2): kol kablosu çıkınca kütüphane Y'yi 0 okur, motor durur. Ekrandaki kol 0'a inmez.
    return { hiz: hiz, yon: yon, yon_yazi: yonYazi(hiz, yon) };
  }

  function kalkisEsigi() {
    const m = window.YEL.motor || {};
    const e = (m.kalkis_yuzde !== null && m.kalkis_yuzde !== undefined) ? m.kalkis_yuzde : m.kalkis_yuzde_varsayim;
    return typeof e === 'number' ? e : 0;
  }
  // TAHMİNİ kanat devri (dev/dk). Model A + kalkış eşiği (SOZLESME §10; F1-geekservo §7). İşaret: + = rotor ekseninde +açı.
  // yon: .ino sayısı (1 ileri, 0 geri); geriye uyum için 'ileri'/'geri' dizgisi de kabul edilir.
  function rpm(hiz, yon) {
    const m = window.YEL.motor || {};
    const isaret = (yon === 0 || yon === 'geri') ? -1 : (yon === 1 || yon === 'ileri') ? 1 : 0;
    const r = (hiz >= kalkisEsigi() && hiz > 0 ? (m.rpm_5v || 0) * hiz / 100 : 0) * isaret * (m.yon_ileri === -1 ? -1 : 1);
    return r === 0 ? 0 : r;                                 // -0 yerine 0
  }

  S.hesapKaydet({ hizYon: hizYon, rpm: rpm });

  // ---------------------------------------------------------------- yardımcılar
  function el(etiket, oz, cocuklar) {
    const e = document.createElement(etiket);
    if (oz) {
      for (const k of Object.keys(oz)) {
        const v = oz[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === 'sinif') e.className = v;
        else if (k === 'yazi') e.textContent = v;
        else e.setAttribute(k, v === true ? '' : String(v));
      }
    }
    (cocuklar || []).forEach((c) => { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function sayi(x) { return x.toLocaleString('tr-TR', { maximumFractionDigits: 1 }); }
  function taslakMi(t) { return typeof t === 'string' && /^TASLAK\b/.test(t); }
  // düz metin; TASLAK ile başlıyorsa önüne görünür TASLAK etiketi (site.css .taslak)
  function metinOgesi(etiket, t, sinif) {
    const e = el(etiket, { sinif: sinif || null });
    if (taslakMi(t)) {
      e.appendChild(el('span', { sinif: 'taslak', yazi: 'TASLAK' }));
      e.appendChild(document.createTextNode(' ' + t.replace(/^TASLAK\s*:?\s*/, '')));
    } else e.textContent = t;
    return e;
  }
  const MOD_ADI = { kol: 'kol', ruzgar: 'rüzgâr' };
  // _html alanı (KILAVUZ.md'den, veri_uret.py kaçışlı üretir; §3.0) kapalı kutuda
  function kutuHtml(baslik, html) {
    const d = el('details', { sinif: 'kol-kilavuz' });
    d.appendChild(el('summary', { yazi: baslik }));
    const ic = el('div', { sinif: 'icerik' });
    ic.innerHTML = html;
    d.appendChild(ic);
    return d;
  }
  function aralikMi(a) { return Array.isArray(a) && a.length === 2 && typeof a[0] === 'number' && typeof a[1] === 'number'; }

  // S9/B5: yön (1 ileri, 0 geri) için benzetimde kanadın dönmeye başladığı ilk kol konumu, topuz yolunun oranı (0..1);
  // hiçbir konumda dönmüyorsa null. Formül ve eşik kol.js'in kendi hizYon/rpm'inden (veri: kod.sabitler, motor).
  function esikKonumu(s, orta, yon) {
    const ileri = yon === 1;
    for (let y = orta; ileri ? y <= s.kolIleriUc : y >= s.kolGeriUc; y += ileri ? 1 : -1) {
      const h = hizYon(y);
      if (rpm(h.hiz, h.yon) !== 0) return constrain(ileri ? (y - orta) / (s.kolIleriUc - orta) : (orta - y) / (orta - s.kolGeriUc), 0, 1);
    }
    return null;
  }

  // S9/B11 + İ6: teknik ayrıntılar "Öğretmen için" kapalı kutusunda. Sayılar yalnız YEL.motor / kod.sabitler'den.
  function ogretmenKutusu(motor, s) {
    const d = el('details', { sinif: 'kol-ogretmen', id: 'kol-ogretmen' });
    d.appendChild(el('summary', { yazi: 'Öğretmen için: benzetimin sayıları' }));
    const ic = el('div', { sinif: 'icerik' });
    const p = (t) => ic.appendChild(el('p', { yazi: t }));
    p('Bu sayıların hiçbiri gerçek parçayla ölçülmedi; hepsi tahmin.');
    const v = typeof motor.besleme_v === 'number' ? sayi(motor.besleme_v) + ' V' : 'besleme gerilimi';
    p('Hız %' + s.maxHiz + ' (en yüksek) PWM demektir: motora ' + v + ', zamanın %' + s.maxHiz +
      '\'inde darbe olarak gider. Motor uçlarındaki ortalama gerilim motor sürücünün çalışma kipine bağlı; ölçülmedi.');
    const esik = kalkisEsigi();
    const olculdu = motor.kalkis_yuzde !== null && motor.kalkis_yuzde !== undefined;
    const ka = motor.kalkis_araligi_yuzde;
    p(olculdu
      ? 'Kalkış eşiği ölçüldü: %' + esik + '. Altında kanat dönmez.'
      : 'Kalkış eşiği ölçülmedi. Benzetim %' + esik + ' varsayar' +
        (aralikMi(ka) ? ' (kanatlı model için tahmin aralığı %' + ka[0] + '–%' + ka[1] + ')' : '') +
        '; altında ekrandaki kanat dönmez. Gerçek kanat %' + s.maxHiz + '\'de bile kalkmayabilir.');
    if (typeof motor.rpm_5v === 'number') {
      const ra = motor.rpm_maxhiz_araligi;
      p('Ekrandaki devir doğrusal bir tahmin: ≈ ' + sayi(motor.rpm_5v) + ' dev/dk × hız / 100' +
        (motor.oran_varsayim ? ' (' + motor.oran_varsayim + ' dişli varsayımı)' : '') + '; %' + s.maxHiz + '\'de ≈ ' +
        sayi(motor.rpm_5v * s.maxHiz / 100) + ' dev/dk.' +
        (aralikMi(ra) ? ' Model aralığı %' + s.maxHiz + '\'de ≈ ' + sayi(ra[0]) + '–' + sayi(ra[1]) + ' dev/dk.' : ''));
    }
    p('"Kol sayısı" kumanda kolunun Y ekseni okumasıdır (0–1023). ' + s.geriEsik + ' ile ' + s.ileriEsik +
      ' arası ölü bölge (hız 0); kol sonları ' + s.kolGeriUc + ' ve ' + s.kolIleriUc + '.');
    if (typeof motor.kaynak === 'string' && motor.kaynak) p('Kaynak: ' + motor.kaynak);
    d.appendChild(ic);
    return d;
  }

  // Sözleşme H: hareket tercihi <html data-hareket="azalt|tam"> (site.js düğmesi). Yoksa site.js'in az()'ı.
  function hareketAzalt() {
    const h = document.documentElement.dataset.hareket;
    if (h === 'azalt') return true;
    if (h === 'tam') return false;
    return typeof S.az === 'function' && !!S.az();
  }
  // Rotora istenen devir. "azalt"ta kanat çizimde dönmez: site.js açıyı az()'a göre dondurur (istenen rpm raporlanır,
  // sınama bunu bekler). site.js'in az()'ı tercihle henüz eşleşmiyorsa (tercih "azalt", az() false) kol.js 0 gönderir.
  function rotorGonder(r) {
    const gonder = (hareketAzalt() && !(typeof S.az === 'function' && S.az())) ? 0 : r;
    if (gonder !== k.sonRpm) { S.rotor.hizAyarla(gonder); k.sonRpm = gonder; }
  }
  function kanatDurumu(hiz, r) {
    return hiz === 0 ? 'durur' : r === 0 ? 'dönmez (hız yetmez)' : 'dakikada ≈ ' + sayi(Math.round(Math.abs(r))) + ' tur';
  }

  // ---------------------------------------------------------------- ekran
  const SERI_ARALIK_MS = 200;      // sanal Seri Monitör: saniyede 5 satır (gerçek kart döngü başına yazar; çok daha sık)
  const SERI_EN_COK = 50;
  // rüzgâr modu süreleri .ino'dan (YEL.kod.ruzgar: esintiAdimSuresi, esintiEnKisaSure, esintiEnUzunSure)
  function ruzgarAyar() {
    const r = (window.YEL.kod && window.YEL.kod.ruzgar) || {};
    return { adim: r.adim_ms > 0 ? r.adim_ms : 150, enKisa: r.en_kisa_ms > 0 ? r.en_kisa_ms : 1000,
      enUzun: r.en_uzun_ms >= r.en_kisa_ms ? r.en_uzun_ms : 3000 };
  }

  let k = null;                    // o anki ekranın durumu (birak'ta null)

  function ciz(panel, YEL, ctx) {
    if (k) birak();
    const s = YEL && YEL.kod && YEL.kod.sabitler;
    const kol = YEL && YEL.kol;
    if (!s || !kol || !Array.isArray(kol.orta)) {
      panel.appendChild(el('p', { sinif: 'not dikkat', yazi: 'Kumanda kolu verisi eksik (veri.js: kod.sabitler / kol).' }));
      S.hata('kol: YEL.kod.sabitler ya da YEL.kol yok');
      return;
    }
    const orta = Math.floor((kol.orta[0] + kol.orta[1]) / 2);
    const motor = YEL.motor || {};
    const kodTaslak = !!(YEL.kod.taslak);

    k = {
      y: orta, p: 0, px: 0, mod: 'kol', hiz: 0, yon: 1, yon_yazi: '', rpm: 0, sonRpm: null,
      orta: orta, s: s, surukle: null, duraklat: false, satirlar: [],
      ruzgar: { hiz: 0, hedef: 0, sonraki: 0 },
      zamanlayicilar: [], kapat: [], dom: {}
    };

    // ---- başlık. S9/B4: iki ayrı bölüm — "Ekranda dene (benzetim)" (sanal kol) ve "Gerçek modelde dene" (ders adımları)
    const kok = el('div', { sinif: 'kol', id: 'kol-kok' });
    kok.appendChild(el('h2', { sinif: 'kol-baslik', yazi: 'Kumanda kolunu dene' }));
    const ekranB = el('section', { sinif: 'kol-bolum kol-bolum-ekran', id: 'kol-ekranda', 'aria-labelledby': 'kol-ekranda-baslik' });
    ekranB.appendChild(el('h3', { sinif: 'kol-bolum-baslik', id: 'kol-ekranda-baslik', yazi: 'Ekranda dene (benzetim)' }));
    kok.appendChild(ekranB);

    // ---- kol + göstergeler
    const duzen = el('div', { sinif: 'kol-duzen' });
    const taban = el('div', { sinif: 'kol-taban', id: 'kol-taban' });
    const olu = el('div', { sinif: 'kol-olu', 'aria-hidden': 'true' }, [el('span', { yazi: 'durur' })]);
    const pUst = (s.ileriEsik - orta) / (s.kolIleriUc - orta);
    const pAlt = (orta - s.geriEsik) / (orta - s.kolGeriUc);
    taban.style.setProperty('--kol-olu-ust', String(constrain(pUst, 0, 1)));
    taban.style.setProperty('--kol-olu-alt', String(constrain(pAlt, 0, 1)));
    // S9/B5: kalkış eşiği işareti — kanadın (benzetimde) dönmeye başladığı ilk kol konumu, iki yönde
    const esikP = { ust: esikKonumu(s, orta, 1), alt: esikKonumu(s, orta, 0) };
    const topuz = el('div', {
      sinif: 'kol-topuz', id: 'kol-topuz', role: 'slider', tabindex: '0',
      'aria-label': 'Kumanda kolu (ileri-geri)', 'aria-orientation': 'vertical',
      'aria-valuemin': s.kolGeriUc, 'aria-valuemax': s.kolIleriUc, 'aria-valuenow': orta,
      'aria-describedby': 'kol-tus-ipucu kol-esik-not'
    });
    taban.appendChild(el('span', { sinif: 'kol-yon kol-yon-ust', 'aria-hidden': 'true', yazi: '▲ İleri' }));
    taban.appendChild(olu);
    if (esikP.ust !== null) {
      taban.style.setProperty('--kol-esik-ust', String(esikP.ust));
      taban.appendChild(el('div', { sinif: 'kol-esik kol-esik-ust', 'aria-hidden': 'true' }, [el('span', { yazi: 'kanat döner' })]));
    }
    if (esikP.alt !== null) {
      taban.style.setProperty('--kol-esik-alt', String(esikP.alt));
      taban.appendChild(el('div', { sinif: 'kol-esik kol-esik-alt', 'aria-hidden': 'true' }, [el('span', { yazi: 'kanat döner' })]));
    }
    taban.appendChild(el('span', { sinif: 'kol-yon kol-yon-alt', 'aria-hidden': 'true', yazi: 'Geri ▼' }));
    taban.appendChild(topuz);
    const saha = el('div', { sinif: 'kol-saha' }, [taban]);

    const gosterge = el('dl', { sinif: 'kol-gosterge' });
    function satir(ad, kimlik, sinif) {
      const dd = el('dd', { id: kimlik, sinif: sinif || null });
      gosterge.appendChild(el('div', { sinif: 'kol-gosterge-satir' }, [el('dt', { yazi: ad }), dd]));
      return dd;
    }
    // S9/B11: çocuk dili — "Y" yerine "Kol sayısı", "dev/dk" yerine "dakikada ≈ N tur"
    k.dom.hiz = satir('Hız', 'kol-hiz', 'kol-hiz-sayi');
    k.dom.yon = satir('Yön', 'kol-yon-deger');
    k.dom.rpm = satir('Kanat', 'kol-rpm');
    k.dom.y = satir('Kol sayısı', 'kol-y');
    k.dom.mod = satir('Mod', 'kol-mod');
    duzen.appendChild(saha);
    duzen.appendChild(gosterge);
    ekranB.appendChild(duzen);
    ekranB.appendChild(el('p', { sinif: 'kol-esik-not', id: 'kol-esik-not', yazi: esikP.ust === null && esikP.alt === null
      ? 'Bu benzetimde kanat hiçbir kol konumunda dönmez: en yüksek hız kalkmaya yetmiyor (tahmin).'
      : 'Kesik çizgilerin arasında kol boşta: kanat durur. Topuzu renkli çizginin ötesine itersen kanat dönmeye başlar. Çizginin yeri bir tahmin; gerçek modelde farklı olabilir.' }));
    ekranB.appendChild(el('p', { sinif: 'kol-tus', id: 'kol-tus-ipucu',
      // S11 (B2, b6_olc): eski tek tümce 21 sözcüktü; ikiye bölündü, anlam ve tuşlar aynı
      yazi: 'Topuzu sürükle ya da seç. ↑ ↓ kolu iter (Shift ile ince), PageUp/PageDown sonuna kadar iter. Space ya da Esc bırakır. Enter: rüzgâr modunu aç/kapa.' }));

    // ---- kolun düğmesi: rüzgâr modu
    const dugme = el('button', { type: 'button', sinif: 'kol-dugme', id: 'kol-dugme', 'aria-pressed': 'false' }, [
      el('span', { sinif: 'kol-dugme-isaret', 'aria-hidden': 'true' }), 'Rüzgâr modu'
    ]);
    const dugmeSatir = el('div', { sinif: 'kol-dugme-satir' }, [dugme,
      el('span', { sinif: 'kol-dugme-not', id: 'kol-dugme-not', yazi: 'Gerçek kolda topuza bastırınca açılır ya da kapanır.' })]);
    dugme.setAttribute('aria-describedby', 'kol-dugme-not');
    ekranB.appendChild(dugmeSatir);
    if (kodTaslak) {
      ekranB.appendChild(el('p', { sinif: 'kol-taslak-not' }, [el('span', { sinif: 'taslak', yazi: 'TASLAK' }),
        ' Kodun rüzgâr modu ve Seri çıktısı henüz kesin değil; buradaki benzetim taslak.']));
    }

    // ---- tahmin notu (MUST; #kol-tahmin görünür). S9/B11 + İ6: çocuğa kısa not; teknik ayrıntı "Öğretmen için" kutusunda
    const tahmin = el('div', { sinif: 'not kol-tahmin', id: 'kol-tahmin' });
    tahmin.appendChild(el('p', {}, [el('strong', { yazi: 'Tahmini: gerçek motor bu hızda dönmeyebilir.' }),
      ' Ekrandaki kanat bir benzetim; gerçek kanadı kendi modelinde denersin.']));
    tahmin.appendChild(ogretmenKutusu(motor, s));
    ekranB.appendChild(tahmin);

    // ---- sanal Seri Monitör
    const seriBas = el('div', { sinif: 'kol-seri-bas' });
    seriBas.appendChild(el('h4', { id: 'kol-seri-baslik', yazi: 'Sanal Seri Monitör' }));
    if (YEL.kod.seri_baud) seriBas.appendChild(el('span', { sinif: 'kol-soluk', yazi: YEL.kod.seri_baud + ' baud' }));
    const duraklatD = el('button', { type: 'button', sinif: 'kol-kucuk', id: 'kol-seri-duraklat', 'aria-pressed': 'false', yazi: 'Duraklat' });
    const temizleD = el('button', { type: 'button', sinif: 'kol-kucuk', id: 'kol-seri-temizle', yazi: 'Temizle' });
    seriBas.appendChild(el('span', { sinif: 'kol-seri-dugmeler' }, [duraklatD, temizleD]));
    ekranB.appendChild(seriBas);
    const seri = el('pre', { sinif: 'kol-seri', id: 'kol-seri', tabindex: '0', role: 'log', 'aria-live': 'off',
      'aria-labelledby': 'kol-seri-baslik' });
    ekranB.appendChild(seri);
    ekranB.appendChild(el('p', { sinif: 'kol-soluk kol-kucuk-yazi', yazi: 'Gerçek kart her döngüde bir satır yazar; burada saniyede ' +
      Math.round(1000 / SERI_ARALIK_MS) + ' satır, en çok ' + SERI_EN_COK + ' satır tutulur.' }));

    // ---- S9/B4: "Gerçek modelde dene" — dersin Dene adımları (ders.json dene; ilk madde USB-A) + KILAVUZ.md kutuları
    const gercekB = el('section', { sinif: 'kol-bolum kol-bolum-gercek', id: 'kol-gercek', 'aria-labelledby': 'kol-dene-baslik' });
    gercekB.appendChild(el('h3', { sinif: 'kol-bolum-baslik', id: 'kol-dene-baslik', yazi: 'Gerçek modelde dene' }));
    const dene = YEL.ders && YEL.ders.dene;
    if (dene && Array.isArray(dene.adimlar) && dene.adimlar.length) {
      const ol = el('ol', { sinif: 'kol-adimlar', 'aria-labelledby': 'kol-dene-baslik' });
      dene.adimlar.forEach((t) => ol.appendChild(metinOgesi('li', String(t))));
      gercekB.appendChild(ol);
      if (dene.beklenen) gercekB.appendChild(metinOgesi('p', String(dene.beklenen), 'kol-beklenen'));
    }
    // KILAVUZ.md'den: "Kurarken dene"nin Çalıştırma satırları ve "Sorun giderme" (kapalı kutular; _html)
    const kil = YEL.kilavuz || {};
    if (kil.kurarken_dene_ekran && kil.kurarken_dene_ekran.dene) {
      gercekB.appendChild(kutuHtml(kil.kurarken_dene_baslik || 'Kurarken dene', kil.kurarken_dene_ekran.dene));
    }
    const sg = kil.bolumler && kil.bolumler.sorun_giderme;
    if (sg && sg.html) gercekB.appendChild(kutuHtml(sg.baslik, sg.html));
    if (gercekB.childNodes.length > 1) kok.appendChild(gercekB);
    panel.appendChild(kok);

    // ---- sahne üstü hız rozeti (kanatların yanında; panel ile aynı bilgi, ekran okuyucudan gizli)
    let rozet = null;
    if (ctx && ctx.sahneUst) {
      rozet = el('div', { sinif: 'kol-rozet', id: 'kol-rozet', 'aria-hidden': 'true' }, [
        el('span', { sinif: 'kol-rozet-hiz' }), el('span', { sinif: 'kol-rozet-rpm' }), el('span', { sinif: 'kol-rozet-az' })
      ]);
      ctx.sahneUst.appendChild(rozet);
    }
    Object.assign(k.dom, { kok, taban, topuz, dugme, seri, duraklatD, rozet });

    // ---- olaylar
    on(taban, 'pointerdown', basla);
    on(taban, 'pointermove', surukle);
    on(taban, 'pointerup', birakTopuz);
    on(taban, 'pointercancel', birakTopuz);
    on(taban, 'lostpointercapture', birakTopuz);
    on(topuz, 'keydown', tus);
    on(dugme, 'click', modDegistir);
    on(duraklatD, 'click', () => {
      k.duraklat = !k.duraklat;
      duraklatD.setAttribute('aria-pressed', String(k.duraklat));
      duraklatD.textContent = k.duraklat ? 'Sürdür' : 'Duraklat';
    });
    on(temizleD, 'click', () => { k.satirlar = []; seri.textContent = ''; });
    if (S.olay && S.olay.on) {
      k.kapat.push(S.olay.on('az', () => guncelle(true)));
    }
    on(window, 'yel:hareket', () => guncelle(true));          // sözleşme H: düğmeyle değişen hareket tercihi
    k.zamanlayicilar.push(setInterval(seriYaz, SERI_ARALIK_MS));
    k.zamanlayicilar.push(setInterval(ruzgarAdim, ruzgarAyar().adim));
    // gerçek kart açılışta setup()'taki iletiyi BİR kez yazar (YEL.kod.seri_mesajlar, .ino'dan). Site ideal bağlantıyı
    // benzetir; gerçekte Seri Monitör geç bağlanırsa bu satır görünmez (kod Seri'yi en çok 3 sn bekler; S10 KOD N1)
    const msj = YEL.kod.seri_mesajlar;
    if (msj && msj.acilis) seriEkle(msj.acilis);

    konumla();
    guncelle(true);
  }

  function on(hedef, ad, fn) {
    hedef.addEventListener(ad, fn);
    k.kapat.push(() => hedef.removeEventListener(ad, fn));
  }

  // ---------------------------------------------------------------- topuz konumu ↔ y
  function yFromP(p) {
    const s = k.s, o = k.orta;
    return p >= 0 ? Math.round(o + p * (s.kolIleriUc - o)) : Math.round(o + p * (o - s.kolGeriUc));
  }
  function pFromY(y) {
    const s = k.s, o = k.orta;
    return y >= o ? (y - o) / (s.kolIleriUc - o) : -(o - y) / (o - s.kolGeriUc);
  }
  function konumla() {
    k.dom.topuz.style.setProperty('--kol-x', k.px.toFixed(4));
    k.dom.topuz.style.setProperty('--kol-y', k.p.toFixed(4));
  }
  function yAyarla(y, px) {
    const s = k.s;
    k.y = constrain(Math.round(y), s.kolGeriUc, s.kolIleriUc);
    k.p = pFromY(k.y);
    k.px = px === undefined ? 0 : px;
    konumla();
    guncelle(false);
  }

  // ---------------------------------------------------------------- işaretçi (fare + dokunmatik + kalem)
  function yaricap() {
    const t = k.dom.taban, b = k.dom.topuz;
    return Math.max(1, (Math.min(t.clientWidth, t.clientHeight) - b.offsetHeight) / 2);
  }
  function isaretten(ev) {
    const r = k.dom.taban.getBoundingClientRect();
    const R = yaricap();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let p = constrain((cy - ev.clientY) / R, -1, 1);         // yukarı = + = ileri
    const xs = Math.sqrt(Math.max(0, 1 - p * p));            // X yalnız görsel; Y'yi hiç değiştirmez
    const px = constrain((ev.clientX - cx) / R, -xs, xs);
    k.p = p; k.px = px;
    k.y = constrain(yFromP(p), k.s.kolGeriUc, k.s.kolIleriUc);
    konumla();
    guncelle(false);
  }
  function basla(ev) {
    if (!k || (ev.pointerType === 'mouse' && ev.button !== 0)) return;
    ev.preventDefault();
    k.surukle = ev.pointerId;
    try { k.dom.taban.setPointerCapture(ev.pointerId); } catch (e) { /* eski tarayıcı */ }
    k.dom.taban.classList.add('kol-tutuluyor');
    try { k.dom.topuz.focus({ preventScroll: true }); } catch (e) { k.dom.topuz.focus(); }
    isaretten(ev);
  }
  function surukle(ev) {
    if (!k || k.surukle !== ev.pointerId) return;
    isaretten(ev);
  }
  function birakTopuz(ev) {
    if (!k || k.surukle === null || (ev && ev.pointerId !== k.surukle)) return;
    k.surukle = null;
    k.dom.taban.classList.remove('kol-tutuluyor');
    yAyarla(k.orta);                                         // yaylı kol: bırakınca ortaya
  }

  // ---------------------------------------------------------------- klavye
  function tus(ev) {
    if (!k || ev.ctrlKey || ev.altKey || ev.metaKey) return;
    const s = k.s, adim = ev.shiftKey ? 1 : 10;
    let y = null;
    switch (ev.key) {
      case 'ArrowUp': case 'ArrowRight': y = k.y + adim; break;
      case 'ArrowDown': case 'ArrowLeft': y = k.y - adim; break;
      case 'PageUp': case 'End': y = s.kolIleriUc; break;
      case 'PageDown': case 'Home': y = s.kolGeriUc; break;
      case 'Escape': case ' ': case 'Spacebar': y = k.orta; break;
      case 'Enter': ev.preventDefault(); modDegistir(); return;
      default: return;
    }
    ev.preventDefault();
    yAyarla(y);
  }

  // ---------------------------------------------------------------- rüzgâr modu (kodun mantığının basit benzetimi)
  function modDegistir() {
    if (!k) return;
    k.mod = k.mod === 'kol' ? 'ruzgar' : 'kol';
    if (k.mod === 'ruzgar') { k.ruzgar.hiz = 0; k.ruzgar.sonraki = 0; }
    const msj = window.YEL.kod && window.YEL.kod.seri_mesajlar;   // .ino: "Mod degisti: ruzgar" / "… kol"
    if (msj) seriEkle(k.mod === 'ruzgar' ? msj.mod_ruzgar : msj.mod_kol);
    k.dom.dugme.setAttribute('aria-pressed', String(k.mod === 'ruzgar'));
    S.duyur(k.mod === 'ruzgar' ? 'Rüzgâr modu açık: kol yok sayılır.' : 'Rüzgâr modu kapalı: kol sürüyor.');
    guncelle(true);
  }
  function ruzgarAdim() {
    if (!k || k.mod !== 'ruzgar') return;
    const r = k.ruzgar, simdi = Date.now(), max = k.s.maxHiz;
    if (simdi >= r.sonraki) {                                // .ino: random(0, maxHiz + 1), random(enKisa, enUzun + 1)
      const a = ruzgarAyar();
      r.hedef = Math.floor(Math.random() * (max + 1));
      r.sonraki = simdi + a.enKisa + Math.floor(Math.random() * (a.enUzun - a.enKisa + 1));
    }
    if (r.hiz < r.hedef) r.hiz += 1; else if (r.hiz > r.hedef) r.hiz -= 1;
    r.hiz = constrain(r.hiz, 0, max);
    guncelle(false);
  }

  // ---------------------------------------------------------------- durum → ekran, rotor, __sim
  function guncelle(zorla) {
    if (!k) return;
    let hiz, yon;
    if (k.mod === 'ruzgar') { hiz = k.ruzgar.hiz; yon = 1; }   // .ino: rüzgâr hep aynı yönden (yon = 1)
    else { const h = hizYon(k.y); hiz = h.hiz; yon = h.yon; }
    const yazi = yonYazi(hiz, yon);
    const r = rpm(hiz, yon);
    const degisti = zorla || hiz !== k.hiz || yon !== k.yon || r !== k.rpm || k.dom.y.textContent !== String(k.y);
    k.hiz = hiz; k.yon = yon; k.yon_yazi = yazi; k.rpm = r;
    rotorGonder(r);
    if (!degisti) return;

    const d = k.dom;
    const kalkamaz = hiz > 0 && r === 0;
    const azalt = hareketAzalt();
    const kanat = kanatDurumu(hiz, r);
    d.hiz.textContent = '%' + hiz;
    d.yon.textContent = yazi;
    d.y.textContent = String(k.y);
    d.mod.textContent = MOD_ADI[k.mod] + (k.mod === 'ruzgar' ? ' (kol yok sayılır)' : '');
    d.rpm.textContent = kanat + (r !== 0 && azalt ? ' (ekranda hareket kapalı)' : '');
    d.kok.dataset.yon = yazi;
    d.kok.dataset.mod = k.mod;
    d.kok.dataset.kanat = hiz === 0 ? 'durur' : kalkamaz ? 'donmez' : 'doner';
    d.topuz.setAttribute('aria-valuenow', String(k.y));
    // S9/B12: ekran okuyucu kanadın dönüp dönmediğini de duyar (rozet aria-hidden); kol sayısı (Y) sonda
    d.topuz.setAttribute('aria-valuetext', yazi + ', hız yüzde ' + hiz + ', kanat ' +
      (hiz === 0 ? 'durur' : kalkamaz ? 'dönmez, hız yetmez' : 'döner' + (azalt ? ', ekranda hareket kapalı' : '')) +
      (k.mod === 'ruzgar' ? ', rüzgâr modu, kol yok sayılır' : '') + ', kol sayısı ' + k.y);
    if (d.rozet) {
      d.rozet.children[0].textContent = 'Hız %' + hiz + ' · ' + yazi;
      d.rozet.children[1].textContent = 'kanat ' + kanat + (hiz > 0 ? ' (tahmin)' : '');
      d.rozet.children[2].textContent = azalt ? 'Hareket azaltma açık: kanat ekranda dönmez' : '';
      d.rozet.children[2].hidden = !azalt;
    }
    // §7 (F5b/K1): yon .ino sayısı (1 ileri, 0 geri), yon_yazi görünen/Seri yazısı
    S.durumBildir('kol', { y: k.y, hiz: hiz, yon: yon, yon_yazi: yazi, mod: k.mod });
  }

  // Seri satırı .ino'nun biçimiyle (YEL.kod.seri_bicim: loop()'taki Serial.print zinciri); {yon} = Seri yön yazısı
  function seriSatir() {
    const b = (window.YEL.kod && window.YEL.kod.seri_bicim) || 'Y: {y} | Hiz: %{hiz} | Yon: {yon} | Mod: {mod}';
    const deger = { y: k.y, hiz: k.hiz, yon: k.yon_yazi, mod: k.mod };
    return b.replace(/\{(y|hiz|yon|mod)\}/g, (_, a) => String(deger[a]));
  }
  function seriEkle(satir) {
    if (!k || k.duraklat) return;
    k.satirlar.push(String(satir));
    if (k.satirlar.length > SERI_EN_COK) k.satirlar.splice(0, k.satirlar.length - SERI_EN_COK);
    const p = k.dom.seri;
    p.textContent = k.satirlar.join('\n');
    p.scrollTop = p.scrollHeight;
  }
  function seriYaz() { if (k) seriEkle(seriSatir()); }

  function birak() {
    if (!k) return;
    k.zamanlayicilar.forEach((z) => clearInterval(z));
    k.kapat.forEach((f) => { try { f(); } catch (e) { /* zaten kapalı */ } });
    if (k.surukle !== null) { try { k.dom.taban.releasePointerCapture(k.surukle); } catch (e) { /* yok */ } }
    if (k.dom.rozet && k.dom.rozet.parentNode) k.dom.rozet.parentNode.removeChild(k.dom.rozet);
    const orta = k.orta;
    k = null;
    S.rotor.hizAyarla(0);
    // S9/Ç5: Dene'den çıkınca __sim.kol son değerde kalmasın: kol bırakılmış (ortada, dur, kol modu)
    S.durumBildir('kol', { y: orta, hiz: 0, yon: 1, yon_yazi: yonYazi(0, 1), mod: 'kol' });
  }

  S.ekranKaydet('dene', { ciz: ciz, birak: birak });
})();
