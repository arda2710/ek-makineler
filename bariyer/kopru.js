/* Portal köprüsü (P5; tema-projeleri yaması, SOZLESME-ONERI.md §P5). yelsite-1'in yamalı kopyasında kol.js'in yerinde
 * yüklenir (index.html: vendor → model → veri → site → ders → kopru, hepsi defer; site.js ilk ekranı
 * DOMContentLoaded'da çizer, bu dosya ondan önce 'ekran' olayına bağlanır).
 *
 * Her ekran değişiminde (ilk ekran dahil) iki iş:
 *   1. Sayfa bir çerçevenin içindeyse (portal kabuğunun iframe'i) üst pencereye
 *        { tur: 'proje-durum', proje, ekran, bitti }
 *      gönderir. proje = YELSITE.proje (P1 kimliği, ör. 'vinc'), ekran = ekranın kimliği, bitti = ekranın türü 'bitti'
 *      mi (true/false). Kabuk böylece iframe'in içini okumadan hangi ekranda olunduğunu bilir. Hedef köken '*':
 *      file:// altında köken "null", iletide gizli bilgi yok; kabuk event.source === iframe.contentWindow denetler.
 *   2. Bitti türündeki ekrana varılınca (Bitti düğmesi, çubuktaki ✓ ya da doğrudan #bitti) YELSITE.sakla ile
 *      '<önek>bitti' anahtarına {"surum":1,"bitti":<ms>} yazar (önek P1'in öneki, ör. 'vinc-sim-bitti'). Kabuk bunu
 *      'storage' olayıyla da duyar: file:// altında kabuk iframe'in belgesini okuyamıyor (SecurityError);
 *      localStorage ve postMessage ise iki kökende de çalışıyor (O3 ölçümü).
 * Temanın ?tema=light|dark ile verilmesi (P5'in öbür yarısı) ilk boyamadan önce gerekir; o yüzden index.html'deki
 * satır içi betikte, burada değil.
 *
 * Kurallar (SOZLESME.md §1.2, §1.3, §9): ağ isteği, Worker, ES modülü ve kod derleme yok; global ad bırakmaz;
 * localStorage yalnız YELSITE.sakla ile. site.js yüklenemediyse sessizce çıkar (ders.js gibi). Yamasız site.js ile de
 * çalışır: o zaman proje 'yel', önek 'yel-sim-'. */
(function () {
  'use strict';
  const S = window.YELSITE;
  if (!S || !S.olay || typeof S.olay.on !== 'function' || !S.sakla) return;
  const Y = window.YEL || {};
  const EKRANLAR = Array.isArray(Y.ekranlar) ? Y.ekranlar : [];
  const bittiMi = (kimlik) => EKRANLAR.some((e) => e && e.kimlik === kimlik && e.tur === 'bitti');
  const proje = typeof S.proje === 'string' ? S.proje : 'yel';
  const onek = typeof S.onek === 'string' ? S.onek : 'yel-sim-';
  let cercevede = false;
  try { cercevede = !!window.parent && window.parent !== window; } catch (e) { cercevede = false; }

  S.olay.on('ekran', (v) => {
    const kimlik = v && typeof v.kimlik === 'string' ? v.kimlik : null;
    if (!kimlik) return;
    const bitti = bittiMi(kimlik);
    if (bitti) S.sakla.yaz(onek + 'bitti', JSON.stringify({ surum: 1, bitti: Date.now() }));
    if (!cercevede) return;
    try {
      window.parent.postMessage({ tur: 'proje-durum', proje: proje, ekran: kimlik, bitti: bitti }, '*');
    } catch (e) { S.hata('kopru: postMessage gönderilemedi: ' + ((e && e.message) || e)); }
  });
})();
