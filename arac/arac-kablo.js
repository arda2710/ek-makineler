/* arac-kablo.js (2026-12-23): aracın kabloları tel tel, gerçek fişleriyle + "hangi uç nereye?" listesi.
 * Yollar kablo-veri.js'ten (Ders 8.1/9.1'in çizimiyle aynı). GLB'deki tek tüplük kabloların yerine geçer; sentez8-adim.js kullanır. */
(() => {
  'use strict';
  const RENK = { siyah: '#1d1e21', kirmizi: '#C9261F', mavi: '#2D6FD0', sari: '#E8B923', beyaz: '#ECECEA', koyu: '#26282B', jst: '#F3EEDC', metal: '#C4C8CD' };
  const FIS = { jst: [[6, 5.8, 3, 'jst']], dupont: [[14, 2.6, 2.6, 'siyah']], 'usb-a': [[12, 12, 4.6, 'metal'], [20, 16, 8, 'koyu']],
    'usb-c': [[6.5, 8.3, 2.6, 'metal'], [13.5, 11, 6, 'beyaz']], 'usb-a-beyaz': [[12, 12, 4.6, 'metal'], [20, 16, 8, 'beyaz']] };
  // uclar: p = veri parçası, son = yolun sonu mu; yazi = sahnedeki etiket, yer = listedeki cümle
  const REHBER = {
    'i2c-1': { ad: 'I2C kablosu: kart ile motor sürücü', renk: '#2D6FD0', uclar: [
      { p: 'i2c1', yer: 'Kart: USB-C ağzının yanındaki I2C soketi', yazi: 'Kart: I2C soketi' },
      { p: 'i2c1', son: 1, yer: 'Motor sürücü: karta yakın yandaki I2C soketi', yazi: 'Motor sürücü: I2C soketi' }],
      not: 'Fiş tek yönlü girer, zorlama. Sürücüyü yerine bastırmadan önce tak: sonra ağız altta kalır.' },
    'i2c-2': { ad: 'I2C kablosu: motor sürücü ile kumanda kolu', renk: '#2D6FD0', uclar: [
      { p: 'i2c2', yer: 'Motor sürücü: boş kalan I2C soketi', yazi: 'Motor sürücü: öbür I2C soketi' },
      { p: 'i2c2', son: 1, yer: 'Kumanda kolu: aynı yana bakan I2C soketi', yazi: 'Kumanda kolu: I2C soketi' }],
      not: 'Kolu yerine bastırmadan önce sürücüdeki ucu tak. Kol oynayınca kabloya değmesin.' },
    'motor-sol': { ad: 'Sol motorun kablosu (arkadan bakınca sol)', renk: '#C9261F', uclar: [
      { p: 'motor-sag-0', son: 1, yer: 'Kırmızı tel: BO + vidası', yazi: 'BO +: kırmızı tel', renk: '#C9261F' },
      { p: 'motor-sag-1', son: 1, yer: 'Siyah tel: BO − vidası', yazi: 'BO −: siyah tel', renk: '#1d1e21' }],
      not: 'Vidayı gevşet, metal ucu sonuna kadar sok, vidayı sık. Hafifçe çekince çıkmamalı.' },
    'motor-sag': { ad: 'Sağ motorun kablosu (arkadan bakınca sağ)', renk: '#1d1e21', uclar: [
      { p: 'motor-sol-0', son: 1, yer: 'Kırmızı tel: AO + vidası', yazi: 'AO +: kırmızı tel', renk: '#C9261F' },
      { p: 'motor-sol-1', son: 1, yer: 'Siyah tel: AO − vidası', yazi: 'AO −: siyah tel', renk: '#1d1e21' }],
      not: 'Tekerlek sonra ters dönerse gücü kes, o motorun iki telini yer değiştir.' },
    guc: { ad: 'Motor güç kablosu', renk: '#1d1e21', uclar: [
      { p: 'guc-vm', son: 1, yer: 'Kırmızı tel: VM vidası', yazi: 'VM: kırmızı tel', renk: '#C9261F' },
      { p: 'guc-gnd', son: 1, yer: 'Siyah tel: GND vidası (köşedeki)', yazi: 'GND: siyah tel', renk: '#1d1e21' },
      { p: 'guc', yer: 'USB fişi: şimdilik boşta', yazi: 'Güç fişi: boşta, takma' }],
      not: 'VM ile GND yer değiştirirse sürücü bozulabilir. Sürücünün üstündeki yazıya bak: kırmızı VM’ye.' },
    'guc-takili': { ad: 'Motor güç kablosunun fişi', renk: '#1d1e21', uclar: [
      { p: 'guc', yer: 'USB fişi: powerbank’ın öbür USB ağzı', yazi: 'Güç fişi: powerbank, en son' }],
      not: 'Kod yüklenip araç kutunun üstüne konduktan sonra tak: takınca motorlar dönebilir.' },
    kart: { ad: 'Kart kablosu', renk: '#ECECEA', uclar: [
      { p: 'kart-kablo', yer: 'Küçük uç: kartın USB-C ağzı', yazi: 'Kart: USB-C ağzı' },
      { p: 'kart-kablo', son: 1, yer: 'Büyük uç: powerbank’ın USB ağzı', yazi: 'Kart kablosu: powerbank' }],
      not: 'Kodu yüklerken bu kablo yerine bilgisayar kablosu takılır.' },
  };

  const BAKIS = { 14: [0.12, 0.8, -0.6], 16: [0.55, 0.6, 1] };   // motor adımı: metin "arkadan bakınca" diyor
  function kur(o) {   // { T, sahne, kamera, kontrol, tuval, etiketler, panel }
    const { T, sahne, kamera, kontrol, tuval } = o, kablolar = [];
    const V = p => new T.Vector3(p[0], p[1], p[2]);
    const malz = (r, met) => new T.MeshStandardMaterial({ color: new T.Color(RENK[r] || r), roughness: met ? 0.32 : 0.55, metalness: met ? 0.8 : 0, side: T.DoubleSide });
    function kutu(p0, p1, en, boy, renk) {
      const z = p1.clone().sub(p0), L = z.length(); z.normalize();
      const x = new T.Vector3(0, 1, 0).cross(z); if (x.lengthSq() < 1e-5) x.set(1, 0, 0); x.normalize();
      const m = new T.Mesh(new T.BoxGeometry(en, boy, L), malz(renk, renk === 'metal'));
      m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, new T.Vector3().crossVectors(z, x), z));
      m.position.copy(p0).add(p1).multiplyScalar(0.5); return m;
    }
    function fis(g, agiz, arka, tip) {
      const d = arka.clone().sub(agiz), L = d.length(), top = FIS[tip].reduce((t, q) => t + q[0], 0); d.normalize();
      let b = agiz.clone();
      FIS[tip].forEach(([boy, en, yuk, r]) => { const s = b.clone().addScaledVector(d, boy * L / top); g.add(kutu(b, s, en, yuk, r)); b = s; });
      if (tip === 'dupont') g.add(kutu(agiz.clone().addScaledVector(d, -4), agiz, 0.7, 0.7, 'metal'));
    }
    function tup(P, r, renk, cizilen) {
      const e = new T.CatmullRomCurve3(P, false, 'centripetal'), n = Math.max(24, Math.ceil(e.getLength() / 1.6));
      const m = new T.Mesh(new T.TubeGeometry(e, n, r, 10, false), malz(renk));
      cizilen.push({ m, top: m.geometry.index.count, dilim: n }); return m;
    }
    (window.ARAC_KABLOLAR || []).forEach(k => {
      const g = new T.Group(), cizilen = [], uc = {}, sonFis = new T.Group();
      k.parca.forEach(p => {
        const P = p.noktalar.map(V); let a = 0, b = P.length;
        uc[p.ad] = [P[0], P[P.length - 1], P[1], P[P.length - 2]];
        if (p.fis_bas) { fis(g, P[0], P[1], p.fis_bas); a = 1; }
        if (p.fis_son) { fis(sonFis, P[P.length - 1], P[P.length - 2], p.fis_son); b = P.length - 1; }
        const tel = P.slice(a, b);
        if (p.tur === 'jst4') {
          const e = new T.CatmullRomCurve3(tel, false, 'centripetal'), n = 90, yan = []; let x = null;
          for (let i = 0; i <= n; i++) { const t = e.getTangentAt(i / n), y = new T.Vector3(t.z, 0, -t.x); if (y.lengthSq() < 0.02) y.copy(x || new T.Vector3(1, 0, 0)); y.normalize(); if (x && y.dot(x) < 0) y.negate(); x = y; yan.push(y); }
          ['siyah', 'kirmizi', 'mavi', 'sari'].forEach((r, j) => g.add(tup(yan.map((y, i) => e.getPointAt(i / n).addScaledVector(y, (j - 1.5) * 1.0)), 0.46, r, cizilen)));
        } else g.add(tup(tel, p.r || 0.6, p.renk || 'siyah', cizilen));
      });
      g.add(sonFis); g.visible = false; sahne.add(g); g.updateMatrixWorld(true);
      const r = REHBER[k.ad];
      kablolar.push({ n: g, ad: k.ad, adim: k.adim, son: k.son, tur: 'kablo', cizilen, sonFis, r,
        kutu: new T.Box3().setFromObject(g, true), yer: new T.Vector3(), ag: [],
        uclar: r.uclar.map(u => ({ ...u, nokta: uc[u.p][u.son ? 1 : 0].clone().lerp(uc[u.p][u.son ? 3 : 2], 0.35), yon: uc[u.p][u.son ? 3 : 2].clone().sub(uc[u.p][u.son ? 1 : 0]).normalize() })) });
    });
    // kablo bir ucundan öbürüne çizilir, son fiş en sonda belirir
    function oran(k, u) { k.cizilen.forEach(c => c.m.geometry.setDrawRange(0, u >= 1 ? c.top : Math.floor(c.dilim * u) * 60)); k.sonFis.visible = u >= 0.98; }

    // ------------------------------------------------------------ sahne işaretleri + panel listesi
    const NS = 'http://www.w3.org/2000/svg', kat = document.createElement('div'); kat.className = 'kr-katman'; o.etiketler.after(kat);
    let isaret = [], secili = null, gecis = null;
    const el = (t, s, y) => { const e = document.createElement(t); if (s) e.className = s; if (y != null) e.textContent = y; return e; };
    const acik = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150; };
    function temizle() { isaret = []; secili = null; kat.replaceChildren(); }
    function liste(adim) {
      temizle(); const L = kablolar.filter(k => k.adim === adim); if (!L.length) return null;
      const svg = document.createElementNS(NS, 'svg'); kat.appendChild(svg);
      const kap = el('section', 'kr'), ul = el('ul', 'kr-liste'); let no = 0;
      kap.append(el('h3', 'kr-baslik', 'Hangi uç nereye?'), el('p', 'kr-aciklama', 'Bir uca bas: oraya yaklaşırız.'));
      L.forEach(k => {
        const li = el('li'), ad = el('p', 'kr-ad'), g = el('div', 'kr-uclar'); li.style.setProperty('--kr-renk', k.r.renk); li.style.setProperty('--kr-yazi', acik(k.r.renk) ? '#1a1a1a' : '#fff');
        ad.append(el('span', null, k.r.ad)); li.append(ad, g);
        k.uclar.forEach(u => {
          no += 1; const b = el('button', 'kr-uc'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.append(el('span', 'kr-no', no), el('span', null, u.yer));
          if (u.renk) { b.style.setProperty('--kr-renk', u.renk); b.style.setProperty('--kr-yazi', '#fff'); }
          const x = el('div', 'kr-etiket'); x.append(el('b', null, no + ' '), document.createTextNode(u.yazi));
          const l = document.createElementNS(NS, 'line'), c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 4); svg.append(l, c); kat.appendChild(x);
          const m = { k, u, b, el: x, l, c, aday: -1 }; isaret.push(m); b.addEventListener('click', () => sec(secili === m ? null : m)); g.appendChild(b);
        });
        if (k.r.not) li.appendChild(el('p', 'kr-not', k.r.not)); ul.appendChild(li);
      });
      const t = el('button', 'kr-genel', 'Bütün kabloyu göster'); t.type = 'button'; t.addEventListener('click', () => sec(null)); kap.append(ul, t);
      return kap;
    }
    // uca en açık bakış: ışınla dene (parçalar önünü kapatmasın)
    function bak(noktalar, m, yon) {
      const rc = new T.Raycaster(), simdi = yon ? new T.Vector3(...yon).normalize() : kamera.position.clone().sub(kontrol.target).normalize(), agir = yon ? 400 : 20; let en = -1e9, ev = null;
      const hedefler = sahne.children.filter(n => n.visible && !kablolar.some(k => k.n === n));
      for (const y of [24, 42, 60, 76]) for (let a = 0; a < 360; a += 30) {
        const e = y * Math.PI / 180, b = a * Math.PI / 180, v = new T.Vector3(Math.cos(e) * Math.sin(b), Math.sin(e), Math.cos(e) * Math.cos(b));
        let puan = v.dot(simdi) * agir + (y === 42 ? 12 : 0);
        noktalar.forEach(p => { rc.set(p.clone().addScaledVector(v, 2.5), v); rc.far = 300; const h = rc.intersectObjects(hedefler, true).find(q => q.object.visible); puan += (h ? h.distance - 300 : 60); });
        if (puan > en) { en = puan; ev = v; }
      }
      const c = noktalar.reduce((t, p) => t.add(p), new T.Vector3()).multiplyScalar(1 / noktalar.length), r = Math.max(m, ...noktalar.map(p => p.distanceTo(c) + m * 0.7));
      const d = r / Math.sin(T.MathUtils.degToRad(kamera.fov / 2)) * (kamera.aspect < 1 ? 1 / kamera.aspect : 1);
      gecis = { bas: performance.now(), t0: kontrol.target.clone(), t1: c, k0: kamera.position.clone(), k1: c.clone().addScaledVector(ev, d) };
    }
    function sec(m) {
      secili = m; isaret.forEach(x => { x.b.setAttribute('aria-pressed', String(x === m)); x.aday = -1; });
      bak(m ? [m.u.nokta] : isaret.map(x => x.u.nokta), m ? 22 : 26, isaret[0] && BAKIS[isaret[0].k.adim]);
    }
    let zaman0 = 0;
    function kare(z) {
      if (gecis) {
        const u = Math.min(1, (z - gecis.bas) / 800), e = u * u * (3 - 2 * u);
        kontrol.target.lerpVectors(gecis.t0, gecis.t1, e); kamera.position.lerpVectors(gecis.k0, gecis.k1, e); if (u >= 1) gecis = null;
      }
      if (!isaret.length) return;
      const W = tuval.clientWidth, H = tuval.clientHeight, dolu = [], v = new T.Vector3();
      const P = isaret.map(m => { v.copy(m.u.nokta).project(kamera); return { x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * H, z: v.z }; });
      isaret.forEach((m, i) => {
        const p = P[i], gor = m.k.n.visible && p.z < 1 && p.x > 4 && p.y > 4 && p.x < W - 4 && p.y < H - 4 && (!secili || secili === m) && z - zaman0 > 500;
        m.el.style.visibility = gor ? 'visible' : 'hidden'; m.l.style.display = m.c.style.display = gor ? '' : 'none'; if (!gor) return;
        const w = m.w || (m.w = m.el.offsetWidth), h = m.h || (m.h = m.el.offsetHeight);
        const A = []; [34, 62, 96].forEach(ara => [[0, -1], [-1, -1], [1, -1], [-1, 0], [1, 0], [0, 1], [-1, 1], [1, 1]].forEach(a => A.push([a, ara])));
        const yer = j => { const [a, ara] = A[j], x = p.x + a[0] * (a[1] ? w * 0.55 : w / 2 + ara) - w / 2, y = p.y + a[1] * (ara + h / 2) - h / 2; return { x0: x, y0: y, x1: x + w, y1: y + h }; };
        const iyi = t => t.x0 > 6 && t.y0 > 54 && t.x1 < W - 6 && t.y1 < H - 54 && dolu.every(q => t.x1 + 4 < q.x0 || t.x0 - 4 > q.x1 || t.y1 + 4 < q.y0 || t.y0 - 4 > q.y1) &&
          P.every(q => q.x < t.x0 - 5 || q.x > t.x1 + 5 || q.y < t.y0 - 5 || q.y > t.y1 + 5);
        if (m.aday < 0 || !iyi(yer(m.aday))) { const j = A.findIndex((_, n) => iyi(yer(n))); m.aday = j < 0 ? 0 : j; }
        const t = yer(m.aday); dolu.push(t); m.el.style.transform = `translate(${t.x0.toFixed(1)}px,${t.y0.toFixed(1)}px)`;
        const yatay = p.y > t.y0 && p.y < t.y1, lx = yatay ? (p.x < t.x0 ? t.x0 : t.x1) : Math.max(t.x0 + 8, Math.min(t.x1 - 8, p.x)), ly = yatay ? p.y : (p.y < t.y0 ? t.y0 : t.y1);
        [['x1', lx], ['y1', ly], ['x2', p.x], ['y2', p.y]].forEach(([a, b]) => m.l.setAttribute(a, b.toFixed(1))); m.c.setAttribute('cx', p.x.toFixed(1)); m.c.setAttribute('cy', p.y.toFixed(1));
      });
    }
    kontrol.addEventListener('start', () => { gecis = null; });
    return { kablolar, oran, liste: a => { zaman0 = performance.now(); return liste(a); }, temizle, kare, genel: () => sec(null), dur: () => { gecis = null; }, isaretler: () => isaret, sec };
  }
  window.ARAC_KABLO = { kur, REHBER };
})();
