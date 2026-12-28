/* kablo-rehber.js: "hangi uç nereye?" (Arda 2026-12-23). yelsite-1 motoruna dışarıdan eklenir; site.js değişmez.
 * Veri: YEL.kablo_rehber[ad] = { ad, a:{yer, uc, tip}, b:{yer, uc, tip}, not? } — a = yolun başı (uc0), b = sonu (uc1).
 * tip: jst | vida | usb-a | ek | yok (3B uç çizilmez; parça zaten modelde).
 * Yaptıkları: (1) uçlara gerçek fişler, I2C kablosu 4 renkli tel; (2) aynı kablonun iki ucunda aynı numara; (3) panelde liste:
 * uca basınca kamera oraya yaklaşır ve etiketi çıkar. */
(function () {
  'use strict';
  const Y = window.YEL, S = window.YELSITE, T = window.THREE, R = Y && Y.kablo_rehber;
  if (!R || !S || !window.__sim) return;
  const panel = document.getElementById('panel'), etiketler = document.getElementById('etiketler');
  if (!panel || !etiketler) return;
  const KABLO = new Map(Y.sahne.kablolar.map((k) => [k.ad, k])), ADIM = new Map(Y.adimlar.map((a) => [a.no, a]));
  const I2C_TEL = ['#202020', '#D0312D', '#2D6FD0', '#E8B923'];   // siyah GND, kırmızı 3V3, mavi SDA, sarı SCL
  const GERCEK_RENK = { '1f5fbf': '#8CC97F', '97a3da': '#CDCED1', ffff86: '#EDE5D3' };
  let r3 = null, uclar = [], secili = null, isaretler = [], kuruldu = false;
  const el = (t, s, y) => { const e = document.createElement(t); if (s) e.className = s; if (y != null) e.textContent = y; return e; };
  const katman = el('div', 'kr-katman'), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  katman.appendChild(svg); etiketler.parentNode.insertBefore(katman, etiketler.nextSibling);
  const acikMi = (hex) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150; };

  // ---------------------------------------------------------------- 3B uçlar
  function egriKur(k) { return new T.CatmullRomCurve3(k.yol.map((p) => new T.Vector3(p[0], p[1], p[2])), false, 'centripetal'); }
  const malz = (renk, r, m) => new T.MeshStandardMaterial({ color: new T.Color(renk), roughness: r == null ? 0.55 : r, metalness: m || 0 });
  function parcaYol(egri, L, s0, s1, r, m, kose) {            // yol boyunca s0..s1 mm arası kılıf
    const P = []; const n = 10; for (let i = 0; i <= n; i++) P.push(egri.getPointAt(Math.min(1, Math.max(0, (s0 + (s1 - s0) * i / n) / L))));
    const g = new T.Group(), c = new T.CatmullRomCurve3(P);
    g.add(new T.Mesh(new T.TubeGeometry(c, 14, r, kose || 12, false), m));
    [0, 1].forEach((t) => { const d = new T.Mesh(new T.CircleGeometry(r, kose || 12), m); m.side = T.DoubleSide;
      d.position.copy(c.getPointAt(t)); d.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), c.getTangentAt(t)); g.add(d); });
    return g;
  }
  function kutuUc(p, yon, olcu, kay, m) {                      // yon boyunca uzanan kutu: olcu [en, boy(y), uzunluk]
    const b = new T.Mesh(new T.BoxGeometry(olcu[0], olcu[1], olcu[2]), m), z = yon.clone().normalize();
    const x = new T.Vector3(0, 1, 0).cross(z); if (x.lengthSq() < 1e-4) x.set(1, 0, 0); x.normalize();
    b.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, new T.Vector3().crossVectors(z, x), z));
    b.position.copy(p).addScaledVector(z, kay); return b;
  }
  function ucCiz(d, k, uc, son) {
    const egri = egriKur(k), L = egri.getLength(), g = new T.Group();
    const p = egri.getPointAt(son ? 1 : 0), disa = egri.getTangentAt(son ? 1 : 0).multiplyScalar(son ? -1 : 1);   // uçtan kabloya doğru
    const sar = (s0, s1, r, m, ks) => (son ? parcaYol(egri, L, L - s1, L - s0, r, m, ks) : parcaYol(egri, L, s0, s1, r, m, ks));
    if (uc.tip === 'jst') {
      g.add(kutuUc(p, disa, [5.6, 2.6, 3.6], 0.6, malz('#F3EEDC', 0.5)));
      g.add(kutuUc(p, disa, [4.4, 0.5, 3.0], 0.9, malz('#D9D2BC', 0.5)).translateY(1.45));
    } else if (uc.tip === 'vida') {
      g.add(sar(0, 3.2, 0.42, malz('#D9C27A', 0.3, 0.8)));
      g.add(sar(2.4, 8.4, 1.25, malz('#17181A', 0.6), 4));
    } else if (uc.tip === 'usb-a') {
      g.add(kutuUc(p, disa, [12, 4.5, 11], -3, malz('#C9CDD2', 0.3, 0.8)));
      g.add(kutuUc(p, disa, [15.5, 7.6, 17], 9.5, malz('#26282B', 0.6)));
    } else if (uc.tip === 'ek') {
      g.add(sar(-1, 9, 2.6, malz('#17181A', 0.65), 14));
    } else return null;
    g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.raycast = () => {}; } });
    r3.kok.add(g);
    return g;
  }
  function telleriCiz(d, k) {                                  // I2C: tek tüp yerine 4 ince tel, motorun çizilme gölgelendiricisiyle
    const egri = egriKur(k), L = egri.getLength(), n = Math.max(40, Math.ceil(L / 1.5)), yan = [];
    let x = null;
    for (let i = 0; i <= n; i++) {
      const t = egri.getTangentAt(i / n), y = new T.Vector3(t.z, 0, -t.x);
      if (y.lengthSq() < 0.02) y.copy(x || new T.Vector3(1, 0, 0)); y.normalize();
      if (x && y.dot(x) < 0) y.negate();
      x = x ? x.clone().lerp(y, 0.35).normalize() : y; yan.push(x);
    }
    I2C_TEL.forEach((renk, j) => {
      const P = yan.map((v, i) => { const a = i / n, s = Math.min(a, 1 - a) * L, w = 1.0 - 0.08 * Math.min(1, s / 12); return egri.getPointAt(a).addScaledVector(v, (j - 1.5) * w); });
      const geo = new T.TubeGeometry(new T.CatmullRomCurve3(P, false, 'centripetal'), n * 2, 0.46, 7, false), uv = geo.attributes.uv, aS = new Float32Array(uv.count);
      for (let i = 0; i < uv.count; i++) aS[i] = uv.getX(i);
      geo.setAttribute('aS', new T.BufferAttribute(aS, 1));
      const m = d.mesh.material.clone(); m.color = new T.Color(renk); m.visible = true;
      m.onBeforeCompile = d.mesh.material.onBeforeCompile; m.customProgramCacheKey = d.mesh.material.customProgramCacheKey;
      const t = new T.Mesh(geo, m); t.frustumCulled = false; t.raycast = () => {}; t.userData.kabuk = true; d.mesh.add(t);
    });
    d.mesh.material.visible = false;
  }
  function kur() {
    if (kuruldu) return; const ic = window.__sim._ic(); r3 = ic && ic.r3; if (!r3 || !r3.kok || !r3.kablolar.length) return;
    kuruldu = true;
    // CAD renkleri -> gerçek parça (kart fotoğrafı): klemensler yeşil, kartın USB-C ağzı ve düğmeleri metal gri, I2C soketi bej
    ['kart', 'm20'].forEach((ad) => { const d = r3.adla.get(ad); if (d) d.nesne.traverse((m) => { if (m.isMesh) [].concat(m.material).forEach((x) => {
      const g = x.color && GERCEK_RENK[x.color.getHexString()]; if (g) x.color.set(g); }); }); });
    Object.keys(R).forEach((ad) => {
      const d = r3.adla.get(ad), k = KABLO.get(ad); if (!d || !k) return;
      if (R[ad].a.tip === 'jst') telleriCiz(d, k);
      [['a', 0], ['b', 1]].forEach(([h, i]) => uclar.push({ ad, h, d, k, son: !!i, uc: R[ad][h], g: ucCiz(d, k, R[ad][h], !!i),
        yer: new T.Vector3(...k.yol[i ? k.yol.length - 1 : 0]) }));
    });
    const once = r3.sahne.onBeforeRender, sonra = r3.sahne.onAfterRender;
    r3.sahne.onBeforeRender = function () { uclar.forEach(ucGuncelle); if (once) once.apply(this, arguments); };
    r3.sahne.onAfterRender = function () { if (sonra) sonra.apply(this, arguments); yerlestir(); };
    ekranCiz();
  }
  function ucGuncelle(u) {
    const a = u.d.acikUni.value;
    u.gorunur = u.d.nesne.visible && (u.son ? a > 0.985 : a > 0.004);
    if (u.g) { u.g.visible = u.gorunur; u.g.position.copy(u.son ? u.d.kay1.value : u.d.kay0.value);
      if (u.soluk !== u.d.soluk) { u.soluk = u.d.soluk; u.g.traverse((m) => { if (m.isMesh) { m.material.transparent = !!u.soluk; m.material.opacity = u.soluk ? 0.35 : 1; } }); } }
  }

  // ---------------------------------------------------------------- panel listesi
  const adimKablolari = () => {
    const a = ADIM.get(window.__sim.adim); return a ? (a.kablolar || []).filter((ad) => R[ad] && KABLO.has(ad)) : [];
  };
  function ekranCiz() {
    document.body.classList.remove('kr-secili'); secili = null; isaretler = []; katman.querySelectorAll('.kr-isaret,.kr-etiket').forEach((x) => x.remove()); svg.replaceChildren();
    const eski = panel.querySelector('.kr'); if (eski) eski.remove();
    const L = adimKablolari(); if (!L.length) return;
    const kap = el('section', 'kr'), ul = el('ul', 'kr-liste');
    kap.appendChild(el('h3', 'kr-baslik', 'Kablolar: hangi uç nereye?'));
    kap.appendChild(el('p', 'kr-aciklama', 'Resimde aynı numara, aynı kablonun iki ucudur. Bir uca bas: oraya yaklaşırız.'));
    L.forEach((ad, i) => {
      const k = KABLO.get(ad), r = R[ad], li = el('li'), renk = r.renk || k.renk || '#202020', yazi = acikMi(renk) ? '#1a1a1a' : '#ffffff';
      li.dataset.kablo = ad; li.style.setProperty('--kr-renk', renk); li.style.setProperty('--kr-yazi', yazi);
      const b = el('p', 'kr-ad'); b.appendChild(el('span', 'kr-no', i + 1)); b.appendChild(el('span', null, r.ad)); li.appendChild(b);
      const g = el('div', 'kr-uclar');
      [['a', 'bir ucu'], ['b', 'öbür ucu']].forEach(([h, s]) => {
        const d = el('button', 'kr-uc'); d.type = 'button'; d.dataset.uc = h; d.setAttribute('aria-pressed', 'false');
        d.appendChild(el('small', null, s)); d.appendChild(el('span', null, r[h].yer)); d.addEventListener('click', () => sec(ad, h)); g.appendChild(d);
      });
      li.appendChild(g); if (r.not) li.appendChild(el('p', 'kr-not', r.not)); ul.appendChild(li);
      ['a', 'b'].forEach((h) => {
        if (r[h].isaretsiz || r[h].etiketli) return;                            // Y kablonun ek yeri: dört kolun ucu aynı noktada
        const x = el('button', 'kr-isaret kr-no', i + 1); x.type = 'button'; x.style.setProperty('--kr-renk', renk); x.style.setProperty('--kr-yazi', yazi);
        x.setAttribute('aria-label', r.ad + ': ' + r[h].yer); x.addEventListener('click', () => sec(ad, h)); x.style.visibility = 'hidden';
        katman.appendChild(x); isaretler.push({ ad, h, el: x, u: uclar.find((u) => u.ad === ad && u.h === h) });
      });
    });
    kap.appendChild(ul);
    const tum = el('button', 'kr-genel', 'Bütün modeli göster'); tum.type = 'button'; tum.addEventListener('click', () => sec(null)); kap.appendChild(tum);
    const hedef = panel.querySelector('.talimat'); if (hedef) hedef.parentNode.insertBefore(kap, hedef); else panel.appendChild(kap);
  }
  function yonBul(u) {                                         // uca en açık bakış: ışınla dene
    const rc = new T.Raycaster(), p = u.yer, en = { puan: -1e9, v: null };
    const nesneler = r3.dugumler.filter((d) => d.nesne.visible).map((d) => d.nesne);
    const egri = egriKur(u.k), t = egri.getTangentAt(u.son ? 1 : 0).multiplyScalar(u.son ? -1 : 1), simdi = r3.kamera.position.clone().sub(r3.kontrol.target).normalize();
    const nokta = p.clone().addScaledVector(t, 4);
    for (const y of [20, 38, 58, 75]) for (let a = 0; a < 360; a += 30) {
      const e = y * Math.PI / 180, b = a * Math.PI / 180, v = new T.Vector3(Math.cos(e) * Math.sin(b), Math.sin(e), Math.cos(e) * Math.cos(b));
      rc.set(nokta.clone().addScaledVector(v, 1.8), v); rc.far = 260;
      const h = rc.intersectObjects(nesneler, true)[0];
      const puan = (h ? h.distance - 260 : 60) + v.dot(simdi) * 25 + (y === 38 ? 12 : 0) + (1 - Math.abs(v.dot(t))) * 22 + v.dot(t) * 10;
      if (puan > en.puan) { en.puan = puan; en.v = v; }
    }
    return [en.v.x, en.v.y, en.v.z];
  }
  function sec(ad, h) {
    const ayni = secili && secili.ad === ad && secili.h === h; secili = ad && !ayni ? { ad, h } : null;
    katman.querySelectorAll('.kr-etiket').forEach((x) => x.remove()); svg.replaceChildren();
    panel.querySelectorAll('.kr-liste > li').forEach((li) => { const o = !!secili && li.dataset.kablo === secili.ad; li.classList.toggle('acik', o);
      li.querySelectorAll('.kr-uc').forEach((b) => b.setAttribute('aria-pressed', String(o && b.dataset.uc === secili.h))); });
    document.body.classList.toggle('kr-secili', !!secili);
    if (!secili) { S.vurgula(null); S.kameraOdakla(null); return; }
    const u = uclar.find((x) => x.ad === ad && x.h === h), d = u && u.d; if (!u) return;
    S.vurgula([ad]);
    const eski = d.kutu, m = u.uc.yakin || 13, c = u.yer;
    d.kutu = new T.Box3(new T.Vector3(c.x - m, c.y - m * 0.7, c.z - m), new T.Vector3(c.x + m, c.y + m * 0.7, c.z + m));
    try { S.kameraOdakla([ad], yonBul(u)); } finally { d.kutu = eski; }
    const e = el('div', 'kr-etiket', u.uc.uc || u.uc.yer), renk = R[ad].renk || u.k.renk; e.style.setProperty('--kr-cizgi', acikMi(renk) || renk === '#202020' ? '' : renk); katman.appendChild(e);
    const l = document.createElementNS(svg.namespaceURI, 'line'), o = document.createElementNS(svg.namespaceURI, 'circle'); o.setAttribute('r', 4); svg.append(l, o);
    secili.el = e; secili.l = l; secili.o = o; secili.u = u;
    if (window.matchMedia('(max-width: 760px)').matches) document.getElementById('sahne').scrollIntoView({ block: 'nearest' });
  }
  const _v = new Float32Array(2); let V = null;
  function ekranda(u, w, h) { V = V || new T.Vector3(); V.copy(u.yer).add(u.son ? u.d.kay1.value : u.d.kay0.value).project(r3.kamera); return { x: (V.x + 1) / 2 * w, y: (1 - V.y) / 2 * h, z: V.z }; }
  function yerlestir() {
    if (!isaretler.length && !secili) return;
    const w = r3.tuval.clientWidth, h = r3.tuval.clientHeight, dolu = [];
    isaretler.forEach((x) => {
      const u = x.u, p = u && u.gorunur ? ekranda(u, w, h) : null, gizle = !p || p.z >= 1 || p.x < 6 || p.y < 6 || p.x > w - 6 || p.y > h - 6 || (secili && secili.ad !== x.ad) || (secili && secili.h === x.h);
      x.el.style.visibility = gizle ? 'hidden' : 'visible'; if (gizle) return;
      let q = { x: p.x, y: p.y - 17 }; const A = [[0, -17], [17, -10], [-17, -10], [19, 9], [-19, 9], [0, 20], [30, -24], [-30, -24], [36, 2], [-36, 2], [24, 28], [-24, 28], [0, -40], [46, -34], [-46, -34]];
      for (const a of A) { const t = { x: p.x + a[0], y: p.y + a[1] }; if (!dolu.some((d) => Math.hypot(d.x - t.x, d.y - t.y) < 25)) { q = t; break; } }
      dolu.push(q); x.el.style.transform = 'translate(' + (q.x - 11).toFixed(1) + 'px,' + (q.y - 11).toFixed(1) + 'px)';
    });
    if (secili && secili.el) {
      const p = ekranda(secili.u, w, h), e = secili.el, ew = e.offsetWidth, eh = e.offsetHeight;
      const ey = p.y > h * 0.42 ? p.y - 78 - eh : p.y + 78, ex = Math.min(w - ew - 10, Math.max(10, p.x + (p.x > w / 2 ? -ew - 26 : 26)));
      const y = Math.min(h - eh - 10, Math.max(58, ey));
      e.style.transform = 'translate(' + ex.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      const lx = Math.min(ex + ew - 8, Math.max(ex + 8, p.x)), ly = y > p.y ? y : y + eh;
      [['x1', lx], ['y1', ly], ['x2', p.x], ['y2', p.y]].forEach(([a, b]) => secili.l.setAttribute(a, b.toFixed(1)));
      secili.o.setAttribute('cx', p.x.toFixed(1)); secili.o.setAttribute('cy', p.y.toFixed(1));
    }
  }
  S.olay.on('hazir', kur); S.olay.on('ekran', () => { if (kuruldu) ekranCiz(); });
  if (window.__sim.hazir) kur();
  window.__kabloRehber = { sec, uclar: () => uclar, isaretler: () => isaretler };
})();
