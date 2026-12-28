/* Sentez-8 kurulum simülasyonu (taslak, 2026-12-08; 12-14 süsleme: malzeme/bitti ekranı, çipler, odak, nabız). Adım = model userData.adim (uret_s8.py). */
(() => {
  'use strict';
  const T = window.THREE;
  const $ = id => document.getElementById(id);
  const uyg = $('uygulama'), tuval = $('tuval'), durum = $('durum-yazi'), panel = $('panel');
  const css = ad => getComputedStyle(document.documentElement).getPropertyValue(ad).trim();

  function hata(m) { durum.hidden = false; durum.textContent = m; }

  // ---- tema düğmesi (site.js ile aynı anahtar)
  const temaDugme = $('tema');
  function temaKoyu() {
    const t = document.documentElement.dataset.theme;
    return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function temaYaz() {
    const k = temaKoyu();
    temaDugme.setAttribute('aria-pressed', String(k));
    temaDugme.title = temaDugme.ariaLabel = k ? 'Açık tema' : 'Koyu tema';
  }
  temaDugme.addEventListener('click', () => {
    const yeni = temaKoyu() ? 'light' : 'dark';
    document.documentElement.dataset.theme = yeni;
    try { localStorage.setItem('arac-sim-tema', yeni); } catch (e) { /* özel pencere */ }
    temaYaz(); renkler();
  });

  // ---- adımlar (sentez-8.json 'adim' alanı)
  const ADIMLAR = [
    ['İki dik çerçeve', 'İki kalın çerçeveyi dik tut: biri arkada, biri önde.'],
    ['Yan çerçeveler', 'Her yana bir küçük çerçeve koy, iki dik çerçeveye pimle bağla.'],
    ['Taban kirişleri', 'İki uzun kirişi çerçevelerin altından geçirip pimle.'],
    ['Ön tekerlekler', 'Sarhoş tekerlekleri taban kirişlerine, ön halkanın hemen önüne tak.'],
    ['Motor direkleri', 'Her yan çerçevenin arkasına dik bir kiriş pimle.'],
    ['Motorlar ve tekerlekler', 'Motorları direklere tak, aksı ve tekerleği geçir.'],
    ['Arka bağlar', 'İki uzun kirişi motorların arkasına enine pimle.'],
    ['Üst kat', 'Üst kirişleri çerçevelerin üstüne pimle.'],
    ['Tabla ve breadboard', 'Tablayı öne, uzunlamasına pimle. Breadboard ve kartı yerleştir.'],
    ['Motor sürücü ve kumanda kolu', 'Taşıyıcıları yanlamasına, ortadan ve yanlardan pimle.'],
    ['Powerbank', 'Powerbank’ı önden içeri sür, sonra iki dayanak pimini tak.'],
    // 12-16: kablolar (12-23; arac-kablo.js çizer, kablo-veri.js'in 'adim'ı)
    ['Kart ile motor sürücü', 'I2C kablosunun bir ucunu karta, öbür ucunu motor sürücüye tak.'],
    ['Motor sürücü ile kumanda kolu', 'İkinci I2C kablosunun bir ucunu motor sürücünün boş soketine, öbür ucunu kumanda koluna tak.'],
    ['Motor kabloları', 'Sol motorun iki telini BO, sağ motorun iki telini AO vidalarına bağla. Sağ ve sol, araca arkadan bakınca. Kabloları sürücü ile kolun arasındaki boşluktan geçir.'],
    ['Motor güç kablosu', 'Kırmızı teli VM, siyah teli GND vidasına bağla. USB fişini powerbank’a takma, önünde boşta bırak.'],
    ['Kart kablosu, en son güç fişi', 'Kartın kodu yüklü olsun, araç dar kutunun üstünde dursun: tekerlekler havada. Kart kablosunun küçük ucunu karta, büyük ucunu powerbank’a tak. En son motor güç kablosunun fişini powerbank’a tak.'],
  ];
  const SON = ADIMLAR.length, BITTI = SON + 1;   // 0 = malzemeler, 1..SON adımlar, BITTI = son ekran
  // adım ipuçları (taslak; gerçek parçada denenmedi)
  const IPUCU = {
    1: 'Çerçevelerin delikleri aynı hizada dursun, yoksa sonraki pimler girmez.',
    4: 'Sarhoş tekerlek serbest dönebilmeli; elinle çevirip dene.',
    6: 'Aks tekerleğe sonuna kadar girsin, tekerlek sallanmasın.',
    9: 'Kartın USB-C girişi arkaya baksın.',
    11: 'Powerbank’ın USB ağızları öne baksın; kabloları sonra oradan takacaksın.',
    14: 'Arkadan bakınca AO solda, BO sağda durur: iki motorun telleri ortada çaprazlaşır, bu doğru. Kabloları tekerleklerden uzak tut.',
    15: 'Vidaları sıktıktan sonra telleri hafifçe çek: çıkmamalı. Metal uçlar birbirine değmemeli.',
  };
  let KB = null;
  let adim = 0, parcalar = [], baslangic = 0, kutuMm = null;
  const TUR = [[/^pim-/, 'pim'], [/^halka/, 'kalın çerçeve'], [/^yan-/, 'küçük çerçeve'], [/^(taban|enine|ust|pb-ust|direk)/, 'kiriş'],
    [/^sarhos/, 'sarhoş tekerlek parçası'], [/^motor-s(ag|ol)$/, 'motor'], [/^aks/, 'aks'], [/^burc/, 'burç'], [/^teker/, 'tekerlek'],
    [/^v5/, 'taşıyıcı'], [/^tabla/, 'tabla'], [/^breadboard/, 'breadboard'], [/^kart-mini/, 'Deneyap kart'],
    [/^motor-surucu/, 'motor sürücü'], [/^kumanda/, 'kumanda kolu'], [/^powerbank/, 'powerbank'],
    [/^i2c/, 'I2C kablosu']];
  const KTUR = { 'i2c-1': 'I2C kablosu', 'i2c-2': 'I2C kablosu', 'motor-sol': 'motor kablosu', 'motor-sag': 'motor kablosu', guc: 'motor güç kablosu', 'guc-takili': 'motor güç kablosu', kart: 'kart kablosu' };
  const turu = q => typeof q !== 'string' && q.tur === 'kablo' ? KTUR[q.ad] : turuAd(q.ad || q);
  const turuAd = ad => (TUR.find(([re]) => re.test(ad)) || [0, ad])[1];

  // parçanın geldiği yön (mm): oraya kadar uzakta başlar, yerine kayar
  function yon(n, ad, p) {
    const sx = p.x >= 0 ? 1 : -1;
    if (n === 11) return [0, 0, 60];
    if (n === 7) return [0, 0, -60];
    if (n === 2 || n === 5 || n === 6) return [sx * 60, 0, 0];
    if (n === 3 || n === 4) return [0, -50, 0];
    return [0, 60, 0];
  }

  let parlak = new Set(), parlakSon = 0;   // nabız atan parçalar (adımın parçaları ya da tıklanan çip)
  function ciz(zaman) {
    const t = baslangic ? (zaman - baslangic) / 1800 : 1;
    const butun = adim === 0 || adim === BITTI;
    parcalar.forEach(q => {
      q.n.visible = (butun || q.adim <= adim) && !(q.son && (butun || adim > q.son));
      if (q.tur === 'kablo') { KB.oran(q, butun || q.adim !== adim ? 1 : Math.min(1, Math.max(0, t))); return; }
      if (butun || q.adim !== adim) { q.n.position.copy(q.yer); return; }
      // önce parça, sonra pimi; powerbank adımında dayanak pimleri en son
      const [a, b] = /^pim-/.test(q.ad) ? [0.55, 1] : [0, 0.6];
      const u = Math.min(1, Math.max(0, (t - a) / (b - a))), k = 1 - u * u * (3 - 2 * u);
      const d = yon(adim, q.ad, q.yer);
      q.n.position.set(q.yer.x + d[0] * k, q.yer.y + d[1] * k, q.yer.z + d[2] * k);
    });
    // nabız: ilk ~3 sn yanıp söner, sonra sabit yeşil kalır
    const s = (zaman - parlakSon) / 1000, g = s < 3 ? 0.55 + 0.45 * Math.cos(s * Math.PI * 2) : 1;
    parcalar.forEach(q => q.ag.forEach(m => { if (m.emissive) m.emissiveIntensity = parlak.has(q) ? g : 0; }));
  }
  function parlat(liste) {
    parlak = new Set(liste); parlakSon = performance.now();
    parcalar.forEach(q => q.ag.forEach(m => { if (m.emissive) m.emissive.setHex(parlak.has(q) ? 0x5fd23a : 0x000000); }));
  }

  // kamera hedefini yumuşakça parçalara kaydır (uzaklık aynı kalır)
  let kay = null;
  function odakla(liste) {
    if (!liste.length || !window.__s8kamera) return;
    const k = new T.Box3(); liste.forEach(q => k.union(q.kutu));
    const hedef = k.getCenter(new T.Vector3()).lerp(merkez, 0.45);
    kay = { bas: performance.now(), t0: kontrol.target.clone(), t1: hedef };
  }

  const yaz = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  function sayim(liste) {
    const say = {};
    liste.filter(q => q.ad !== 'guc-takili' || adim === 16).forEach(q => { const ad = turu(q); say[ad] = (say[ad] || 0) + 1; });
    return Object.entries(say).sort((a, b) => a[0].localeCompare(b[0], 'tr'));
  }
  function ciplar(liste) {
    return `<ul class="parcalar">${sayim(liste).map(([k, v]) =>
      `<li><button type="button" data-tur="${yaz(k)}">${yaz(k)} × ${v}</button></li>`).join('')}</ul>`;
  }
  // CAD renkleri -> gerçek parça (kart fotoğrafı): klemensler yeşil, USB-C ağzı ve düğmeler metal gri, I2C soketi bej
  const GERCEK_RENK = { klemens: '#8CC97F', 'step-97A3DA': '#CDCED1', 'step-FFFF86': '#EDE5D3' };
  const kisayol = '<p class="s8-kisa">← → adım değiştir · T tekrar oynat · R görünüşü sıfırla · parçaya tıkla: sahnede göster</p>';

  let oncekiKablo = false;
  function adimaGit(n) {
    adim = Math.min(BITTI, Math.max(0, n));
    baslangic = performance.now();
    const bu = parcalar.filter(q => q.adim === adim);
    if (adim === 0) {
      panel.innerHTML = `
        <p class="ust-etiket">Başlamadan önce</p>
        <h2>Deneyap aracını kur</h2>
        <p>Bu araç ${SON} adımda kurulur. Her adımda yeni parçalar sahnede yerine kayar ve <b>yeşil yanıp söner</b>.
        Sahneyi fareyle döndürebilir, tekerlekle yakınlaştırabilirsin.</p>
        <h3>Malzemeler</h3>
        <p class="s8-soluk">Masaya önce bunları hazırla. Bir parçaya tıklarsan araçta nerede olduğunu gösteririm.</p>
        ${ciplar(parcalar)}
        <button type="button" class="s8-basla" id="s8-basla">Kuruluma başla →</button>
        ${kisayol}`;
      parlat([]);
    } else if (adim === BITTI) {
      const b = kutuMm ? `${kutuMm.map(v => Math.round(v)).join(' × ')} mm` : '';
      panel.innerHTML = `
        <p class="ust-etiket">Tamamlandı</p>
        <h2>Araç hazır!</h2>
        <p>Bütün parçalar yerinde. Şimdi kartı programlayıp aracı sürebilirsin.</p>
        <dl class="s8-olcu">
          <dt>Boyu (en × yükseklik × uzunluk)</dt><dd>${b}</dd>
          <dt>Parça</dt><dd>${parcalar.filter(q => q.tur !== 'kablo').length} parça, ${parcalar.filter(q => q.tur === 'kablo' && !q.son).length} kablo</dd>
        </dl>
        <h3>Son kontrol</h3>
        <ol>
          <li>Tekerlekleri elinle çevir: hiçbir kablo değmesin.</li>
          <li>Powerbank yerinden kaymasın, iki dayanak pimi takılı olsun.</li>
          <li>I2C kablolarının fişleri sonuna kadar otursun.</li>
        </ol>
        <button type="button" class="s8-basla" id="s8-bastan">Baştan izle</button>
        ${kisayol}`;
      parlat([]);
    } else {
      const [baslik, metin] = ADIMLAR[adim - 1];
      const cumle = metin.split(/(?<=\.)\s+/).filter(Boolean);
      panel.innerHTML = `
        <p class="ust-etiket">Adım ${adim} / ${SON}</p>
        <h2>${yaz(baslik)}</h2>
        <h3>Parçalar</h3>
        ${ciplar(bu)}
        <ol class="s8-yap">${cumle.map(c => `<li>${yaz(c)}</li>`).join('')}</ol>
        ${IPUCU[adim] ? `<p class="s7-not"><b>İpucu:</b> ${yaz(IPUCU[adim])}</p>` : ''}
        ${kisayol}`;
      parlat(bu);
    }
    if (KB) { const kr = adim > 0 && adim !== BITTI ? KB.liste(adim) : (KB.temizle(), null); if (kr) panel.querySelector('.s8-yap').after(kr); }
    panel.querySelectorAll('.parcalar button').forEach(b => b.addEventListener('click', () => {
      const tur = b.dataset.tur;
      const havuz = adim === 0 || adim === BITTI ? parcalar : parcalar.filter(q => q.adim <= adim);
      const sec = havuz.filter(q => turu(q) === tur);
      parlat(sec); odakla(sec);
    }));
    const bas = $('s8-basla'); if (bas) bas.addEventListener('click', () => adimaGit(1));
    const bt = $('s8-bastan'); if (bt) bt.addEventListener('click', () => adimaGit(1));
    if (adim === 0 || adim === BITTI) { if (window.__s8kamera) aciyaGit(0); } else if (KB && bu.some(q => q.tur === 'kablo')) { kay = null; KB.genel(); gor.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false')); } else { if (KB) KB.dur(); if (oncekiKablo) aciyaGit(0); odakla(bu); }
    oncekiKablo = bu.some(q => q.tur === 'kablo');
    kontrol.autoRotate = adim === 0 || adim === BITTI;
    $('sayac').textContent = adim === 0 ? 'Malzemeler' : adim === BITTI ? 'Bitti' : `Adım ${adim} / ${SON}`;
    $('onceki').disabled = adim === 0; $('sonraki').disabled = adim === BITTI;
    $('sonraki').innerHTML = adim === SON ? 'Bitir <span aria-hidden="true">✓</span>' : 'Sonraki <span aria-hidden="true">→</span>';
    [...$('cubuk').children].forEach((b, i) => {
      b.classList.toggle('gecti', i < adim);
      if (i === adim) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    panel.scrollTop = 0;
  }
  ['Malzeme', ...ADIMLAR.map((_, i) => String(i + 1)), '✓'].forEach((ad, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = ad;
    if (i === 0 || i === BITTI) b.className = 'ek';
    b.title = i === 0 ? 'Malzemeler' : i === BITTI ? 'Bitti' : `${i}. ${ADIMLAR[i - 1][0]}`;
    b.addEventListener('click', () => adimaGit(i)); $('cubuk').appendChild(b);
  });
  $('marka').addEventListener('click', e => { e.preventDefault(); adimaGit(0); });
  $('onceki').addEventListener('click', () => adimaGit(adim - 1));
  $('sonraki').addEventListener('click', () => adimaGit(adim + 1));
  $('tekrar').addEventListener('click', () => adimaGit(adim));
  addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') adimaGit(adim + 1);
    else if (e.key === 'ArrowLeft') adimaGit(adim - 1);
    else if (e.key === 't' || e.key === 'T') adimaGit(adim);
  });

  // ---- sahne
  if (!T || !T.GLTFLoader || !T.OrbitControls) { hata('3B kitaplığı yüklenemedi.'); return; }
  const renderer = new T.WebGLRenderer({ canvas: tuval, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.NeutralToneMapping;
  const sahne = new T.Scene();
  sahne.add(new T.HemisphereLight(0xffffff, 0x8a8f94, 2.2));
  const isik = new T.DirectionalLight(0xffffff, 2.0); isik.position.set(0.45, 1, 0.65); sahne.add(isik);
  const dolgu = new T.DirectionalLight(0xffffff, 0.7); dolgu.position.set(-0.6, 0.4, -0.7); sahne.add(dolgu);
  const kamera = new T.PerspectiveCamera(35, 1, 4, 8000);
  const kontrol = new T.OrbitControls(kamera, tuval);
  kontrol.enableDamping = true; kontrol.dampingFactor = 0.12; kontrol.minDistance = 70; kontrol.maxDistance = 2400;
  kontrol.rotateSpeed = 0.8; kontrol.autoRotateSpeed = 0.6;
  kontrol.addEventListener('start', () => { kay = null; kontrol.autoRotate = false; });

  // zemin gölgesi (tuvalde çizilen yumuşak leke)
  const gt = document.createElement('canvas'); gt.width = gt.height = 128;
  const gx = gt.getContext('2d'), gr = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,0.42)'); gr.addColorStop(0.5, 'rgba(0,0,0,0.2)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  gx.fillStyle = gr; gx.fillRect(0, 0, 128, 128);
  const gd = new T.CanvasTexture(gt); gd.colorSpace = T.SRGBColorSpace;
  const golge = new T.Mesh(new T.PlaneGeometry(1, 1),
    new T.MeshBasicMaterial({ map: gd, transparent: true, depthWrite: false, toneMapped: false }));
  golge.rotation.x = -Math.PI / 2; golge.position.y = 0.05; golge.renderOrder = -1; sahne.add(golge);

  function renkler() {
    renderer.setClearColor(new T.Color(css('--sahne') || '#e6ebee'), 1);
    golge.material.opacity = temaKoyu() ? 0.9 : 0.75;
  }

  let merkez = new T.Vector3(), yaricap = 150;
  // hazır açılar: [ad, yön (merkezden kameraya)] — +Z ön, +X V yanı, +Y yukarı
  const ACILAR = [
    ['Önden ¾', [0.75, 0.55, 1]], ['V yanından', [1, 0.12, 0]], ['I yanından', [-1, 0.12, 0]],
    ['Üstten', [0, 1, 0.001]], ['Arkadan ¾', [-0.75, 0.55, -1]],
  ];
  function aciyaGit(i) {
    const y = new T.Vector3(...ACILAR[i][1]).normalize();
    const d = yaricap / Math.sin(T.MathUtils.degToRad(kamera.fov / 2)) * (kamera.aspect < 1 ? 1.25 : 0.8);
    kamera.position.copy(merkez).addScaledVector(y, d);
    kay = null; if (KB) KB.dur(); kontrol.target.copy(merkez); kontrol.update();
    document.querySelectorAll('#gorunusler button').forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
  }
  const gor = $('gorunusler');
  ACILAR.forEach(([ad], i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = ad; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => aciyaGit(i)); gor.appendChild(b);
  });
  $('sifirla').addEventListener('click', () => aciyaGit(0));
  addEventListener('keydown', e => { if ((e.key === 'r' || e.key === 'R') && !e.ctrlKey && !e.metaKey) aciyaGit(0); });
  kontrol.addEventListener('start', () => gor.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false')));

  function boyutla() {
    const w = tuval.clientWidth || 1, h = tuval.clientHeight || 1;
    renderer.setSize(w, h, false); kamera.aspect = w / h; kamera.updateProjectionMatrix();
  }
  new ResizeObserver(boyutla).observe(tuval);

  function dongu(z) {
    z = z || performance.now(); ciz(z);
    if (kay) {   // odak kayması: hedef ve kamera birlikte kayar
      const u = Math.min(1, (z - kay.bas) / 700), e = u * u * (3 - 2 * u);
      const yeni = kay.t0.clone().lerp(kay.t1, e), fark = yeni.clone().sub(kontrol.target);
      kontrol.target.add(fark); kamera.position.add(fark);
      if (u >= 1) kay = null;
    }
    if (KB) KB.kare(z);
    kontrol.update(); renderer.render(sahne, kamera); requestAnimationFrame(dongu); }

  function yukle() {
    if (!window.ARAC_MODEL) { hata('Model dosyası (model/arac-model.js) yüklenemedi.'); return; }
    const s = atob(window.ARAC_MODEL); window.ARAC_MODEL = null;
    const u8 = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i);
    new T.GLTFLoader().parse(u8.buffer, '', gltf => {
      const kok = gltf.scene.getObjectByName('arac');
      if (!kok) { hata('Modelde "arac" kök düğümü yok.'); return; }
      sahne.add(gltf.scene);
      const cocuk = kok.children;
      const bilesen = cocuk.filter(c => c.userData.tur === 'bilesen').length;
      const kablo = cocuk.filter(c => c.userData.tur === 'kablo').length;
      const surum = String(kok.userData.tasarim_surum || '').split(' ')[0] || 'sentez-8';
      window.SENTEZ8_GORUNUM = { surum, dugum: cocuk.length, bilesen, kablo };   // doğrulama betiği okur
      document.title = `Araç: ${surum} kurulum simülasyonu`;
      const kutu = new T.Box3().setFromObject(kok, true);
      const kure = kutu.getBoundingSphere(new T.Sphere());
      merkez = kure.center; yaricap = kure.radius;
      const sx = kutu.max.x - kutu.min.x, sz = kutu.max.z - kutu.min.z;
      golge.scale.set(sx * 1.5, sz * 1.25, 1);
      golge.position.set((kutu.min.x + kutu.max.x) / 2, 0.05, (kutu.min.z + kutu.max.z) / 2);
      boyutla(); aciyaGit(0);
      // modeldeki tek tüplük kabloların yerine tel tel çizilenler (arac-kablo.js)
      KB = window.ARAC_KABLO.kur({ T, sahne, kamera, kontrol, tuval, etiketler: $('etiketler') });
      cocuk.filter(c => c.userData.tur === 'kablo').forEach(c => { c.visible = false; });
      parcalar = cocuk.filter(c => c.userData.tur !== 'kablo').map(n => {
        const ag = [];
        n.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); ag.push(m.material);
          const r = GERCEK_RENK[(m.material.name || '').split('.')[0]]; if (r) m.material.color.set(r); } });
        return { n, ad: n.userData.name || n.name, adim: n.userData.adim, tur: n.userData.tur, yer: n.position.clone(), ag,
          kutu: new T.Box3().setFromObject(n, true) };
      });
      parcalar.push(...KB.kablolar);
      kutuMm = [kutu.max.x - kutu.min.x, kutu.max.y - kutu.min.y, kutu.max.z - kutu.min.z];
      window.__s8kamera = true; window.__s8kablo = KB;
      adimaGit(0);
      durum.hidden = true;
    }, e => { hata('Model açılamadı.'); console.warn(e); });
  }

  temaYaz(); renkler();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { temaYaz(); renkler(); });
  boyutla(); dongu();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', yukle); else yukle();
})();
