/* 粉嫩捷運主題（只改外觀，不改遊戲規則）
   - 一律使用新主題（右上角的「舊版畫面」切換按鈕已於 2026-12-21 移除；addToggle 保留但不再呼叫）。
   - 所有樣式寫在 theme-metro.css，並以 body.theme-pastel 為範圍；切回舊版時會把本檔加上的
     圓點、站號徽章、悠遊卡裝飾全部移除，並還原路線顏色。
   - 遊戲資料與流程都不碰；道具、事件、設施、角色圖沿用原本素材。 */
(() => {
  const KEY = 'metro-theme';
  // 舊版畫面已停用：一律使用新版（粉嫩）外觀，也清掉以前存的切換設定
  let pastel = true;
  try { localStorage.removeItem(KEY); } catch (e) {}

  // 中和新蘆線用明顯的橘、環狀線用明顯的黃，避免兩條線看起來一樣
  const OFFICIAL = { BR: '#b07a3a', R: '#e3002c', G: '#008659', O: '#f07d16', BL: '#0070bd', Y: '#ffd21f' };
  const LINE_NAME_INK = { Y: '#4a3d00' };
  const ORIGINAL = {};               // 舊版路線色，切回時還原
  try { if (typeof lines === 'object') for (const k in OFFICIAL) if (lines[k]) ORIGINAL[k] = lines[k].color; } catch (e) {}

  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); return n; };
  const lineOf = code => (String(code).match(/^[A-Z]+/) || [''])[0];
  const colorOf = code => OFFICIAL[lineOf(code)] || '#888';
  // t>0 往白色混，t<0 往深色混
  const mix = (c, t) => {
    const n = parseInt(c.slice(1), 16), rgb = [n >> 16, (n >> 8) & 255, n & 255];
    return '#' + rgb.map(v => Math.round(t >= 0 ? v + (255 - v) * t : v * (1 + t)).toString(16).padStart(2, '0')).join('');
  };
  const hex = c => { const m = String(c).match(/\d+/g); return m && !String(c).startsWith('#') ? '#' + m.slice(0, 3).map(v => (+v).toString(16).padStart(2, '0')).join('') : String(c).toLowerCase(); };

  // ---- 路線色：地圖、圖例、路線標籤 ----
  function setLineColors(toPastel) {
    const map = {};
    for (const k in ORIGINAL) {
      const from = toPastel ? ORIGINAL[k] : OFFICIAL[k], to = toPastel ? OFFICIAL[k] : ORIGINAL[k];
      map[from.toLowerCase()] = to;
      try { lines[k].color = to; } catch (e) {}
    }
    document.querySelectorAll('#tracks [stroke]').forEach(p => { const s = (p.getAttribute('stroke') || '').toLowerCase(); if (map[s]) p.setAttribute('stroke', map[s]); });
    document.querySelectorAll('.legend i, .route-tags span').forEach(n => { const h = hex(n.style.backgroundColor || ''); if (map[h]) n.style.background = map[h]; });
  }

  // ---- 車站：圓點標記＋站號徽章 ----
  function decorateStation(g) {
    if (g.dataset.pastel) return;
    const codes = (g.querySelector('.station-code')?.textContent || '').split('·').map(s => s.trim()).filter(Boolean);
    if (!codes.length) return;
    g.dataset.pastel = '1';
    const transfer = new Set(codes.map(lineOf)).size > 1;
    const c1 = colorOf(codes[0]);
    const c2 = transfer ? colorOf(codes.find(c => lineOf(c) !== lineOf(codes[0]))) : c1;
    // 立體月台格：只保留圓角菱形平面＋兩側厚度（側面帶路線色）
    const hw = transfer ? 74 : 64, hh = transfer ? 30 : 26, T = 18, cy = -2;
    const top = `M${-hw} ${cy}L0 ${cy - hh}L${hw} ${cy}L0 ${cy + hh}Z`;
    const left = `M${-hw} ${cy}L0 ${cy + hh}V${cy + hh + T}L${-hw} ${cy + T}Z`;
    const right = `M${hw} ${cy}L0 ${cy + hh}V${cy + hh + T}L${hw} ${cy + T}Z`;
    const mark = el('g', { class: 'pm' });
    mark.append(el('ellipse', { class: 'pm-shadow', cy: cy + hh + T - 4, rx: hw + 10, ry: hh * .7 }));
    mark.append(el('path', { class: 'pm-side', d: left, fill: mix(c1, .45), stroke: mix(c1, .45) }));
    mark.append(el('path', { class: 'pm-side', d: right, fill: mix(c2, .22), stroke: mix(c2, .22) }));
    mark.append(el('path', { class: 'pm-top', d: top }));
    mark.append(el('path', { class: 'pm-edge', d: `M${-hw} ${cy}L0 ${cy + hh}L${hw} ${cy}` }));
    g.prepend(mark);
    const bottom = cy + hh + T;
    const badges = el('g', { class: 'pm-codes', transform: `translate(0 ${bottom + 50})` });
    const w = codes.map(c => c.length * 9 + 14), gap = 4, total = w.reduce((a, b) => a + b, 0) + gap * (codes.length - 1);
    let x = -total / 2;
    codes.forEach((c, i) => {
      badges.append(el('rect', { x, y: -13, width: w[i], height: 21, rx: 8, fill: colorOf(c) }));
      const t = el('text', { x: x + w[i] / 2, y: 3, 'text-anchor': 'middle', fill: LINE_NAME_INK[lineOf(c)] || '#fff' });
      t.textContent = c; badges.append(t);
      x += w[i] + gap;
    });
    g.append(badges);
    const name = g.querySelector('.station-name');
    if (name) { g.dataset.nameY = name.getAttribute('y') || ''; name.setAttribute('y', bottom + 27); }
  }
  function undecorateStation(g) {
    g.querySelectorAll(':scope>.pm, :scope>.pm-codes').forEach(n => n.remove());
    const name = g.querySelector('.station-name');
    if (name && g.dataset.nameY) name.setAttribute('y', g.dataset.nameY);
    delete g.dataset.pastel; delete g.dataset.nameY;
  }
  const decorateAll = () => document.querySelectorAll('#tiles .station').forEach(decorateStation);

  // ---- 路線白色外框：在每條路線下方複製一條白線 ----
  function buildCasing() {
    const tracks = document.getElementById('tracks');
    if (!tracks || tracks.querySelector('.tm-casing')) return;
    [...tracks.children].forEach(p => {
      if (p.hasAttribute('transform') || p.hasAttribute('stroke-dasharray') || !p.getAttribute('stroke')) return;
      const c = p.cloneNode(false);
      c.setAttribute('class', 'tm-casing tm-added');
      c.setAttribute('stroke', '#fff');
      c.removeAttribute('id');
      tracks.insertBefore(c, p);
    });
  }

  // ---- 城市底圖：桌遊棋盤、河流、山、公園、地標、城市點綴（只在新版顯示） ----
  const smooth = pts => {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
    }
    return d;
  };
  // 河道依車站相對位置畫的示意，不是精確地理；已用程式檢查避開車站月台與站名。
  // w = 水面半寬
  const RIVERS = [
    { name: '淡水河', w: 34, label: 18, pts: [[150, 520], [400, 720], [510, 900], [560, 1130], [760, 1235], [1000, 1255], [1380, 1310], [1400, 1600], [1420, 1900], [1440, 2080], [1497, 2200], [1480, 2440], [1420, 2620], [1200, 2840], [1110, 2950]] },
    { name: '基隆河', w: 17, label: 70, pts: [[1405, 1770], [1560, 1810], [1760, 1858], [1930, 1893], [2040, 1898], [2180, 1905], [2450, 1922], [2750, 1930], [3000, 1915], [3140, 1910], [3320, 1875], [3520, 1800], [3900, 1760], [4140, 1690], [4340, 1570], [4560, 1420], [4760, 1250]] },
    { name: '新店溪', w: 22, label: 30, pts: [[1110, 2950], [1200, 2985], [1300, 2994], [1460, 3060], [1460, 3260], [1740, 3385], [2060, 3430], [2300, 3500], [2520, 3625], [2710, 3760], [2825, 3880], [2755, 4030], [2738, 4180], [2734, 4340], [2768, 4530], [2815, 4760]] },
    { name: '大漢溪', w: 28, label: 55, pts: [[1110, 2950], [940, 3040], [810, 3180], [770, 3450], [720, 3720], [650, 4100], [570, 4500], [530, 4760]] }
  ];
  const hill = (x, y, w, h, fill) => `<path d="M${x - w} ${y}C${x - w * .55} ${y - h * 1.25} ${x + w * .55} ${y - h * 1.25} ${x + w} ${y}Z" fill="${fill}"/>`;

  // 固定亂數，讓每次開啟的點綴位置一樣
  let seed = 20261220;
  const rng = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pick = a => a[Math.floor(rng() * a.length)];

  // ---- 佔位網格：路線、車站、河流、地標都登記進來，點綴只放在空地 ----
  const CELL = 20, GN = 240;
  let occ = null;
  const markBox = (x0, y0, x1, y1) => {
    for (let gx = Math.max(0, Math.floor(x0 / CELL)); gx <= Math.min(GN - 1, Math.floor(x1 / CELL)); gx++)
      for (let gy = Math.max(0, Math.floor(y0 / CELL)); gy <= Math.min(GN - 1, Math.floor(y1 / CELL)); gy++) occ[gy * GN + gx] = 1;
  };
  const freeBox = (x0, y0, x1, y1) => {
    if (x0 < 200 || y0 < 210 || x1 > 4620 || y1 > 4670) return false;
    for (let gx = Math.floor(x0 / CELL); gx <= Math.floor(x1 / CELL); gx++)
      for (let gy = Math.floor(y0 / CELL); gy <= Math.floor(y1 / CELL); gy++) if (occ[gy * GN + gx]) return false;
    return true;
  };
  const markPath = (p, r, step = 16) => {
    let len = 0; try { len = p.getTotalLength(); } catch (e) { return; }
    for (let s = 0; s <= len; s += step) { const q = p.getPointAtLength(s); markBox(q.x - r, q.y - r, q.x + r, q.y + r); }
  };
  function buildOccupancy(riverEls) {
    occ = new Uint8Array(GN * GN);
    document.querySelectorAll('#tracks>*').forEach(p => { if (!p.hasAttribute('transform') && !p.classList.contains('tm-casing')) markPath(p, 34); });
    // 車站：月台、站名、上方站人的位置、左上角標記
    try { nodes.forEach(n => { markBox(n.x - 82, n.y - 40, n.x + 82, n.y + 32); markBox(n.x - 64, n.y + 30, n.x + 64, n.y + 112); markBox(n.x - 62, n.y - 118, n.x + 62, n.y - 30); markBox(n.x + 50, n.y - 92, n.x + 124, n.y - 8); }); } catch (e) {}
    riverEls.forEach(([p, w]) => markPath(p, w + 18));
  }
  const occupiedShare = (x0, y0, x1, y1) => {
    let n = 0, t = 0;
    for (let gx = Math.floor(x0 / CELL); gx <= Math.floor(x1 / CELL); gx++)
      for (let gy = Math.floor(y0 / CELL); gy <= Math.floor(y1 / CELL); gy++) { t++; if (gx < 0 || gy < 0 || gx >= GN || gy >= GN || occ[gy * GN + gx]) n++; }
    return n / t;
  };

  // ---- 機會命運（黃）、遊戲（綠）、事件（紫）：直接立在格子上的方塊標記 ----
  const MARK_COLOR = { chance: ['#ffd96e', '#d39a1e'], minigame: ['#7ad9a6', '#2f9e66'], event: ['#c7aaf0', '#8a68c4'] };
  // 平面標記：整塊格子頂面鋪上顏色，中間放符號（機會命運＝問號、遊戲＝手把、事件＝星星）
  // 平面符號（以 0,0 為中心，約 48×48），白色填色＋路線深色描邊
  const MARK_SYMBOL = {
    chance: ink => `<path d="M-11-12a11 11 0 1 1 15 10.3c-3 1.2-4 3-4 6.2v1.5" fill="none" stroke="${ink}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="17" r="7.5" fill="${ink}"/><path d="M-11-12a11 11 0 1 1 15 10.3c-3 1.2-4 3-4 6.2v1.5" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="17" r="4.3" fill="#fff"/>`,
    minigame: ink => `<path d="M-15-12h30a12 12 0 0 1 11.6 9l3.4 13a7.5 7.5 0 0 1-12.8 6.8L11 9h-22l-6.2 7.8A7.5 7.5 0 0 1-30 10l3.4-13A12 12 0 0 1-15-12Z" fill="#fff" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><path d="M-15-5v10M-20 0h10" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><circle cx="12" cy="-4" r="3.3" fill="#f07796"/><circle cx="18" cy="3" r="3.3" fill="#f2b84b"/>`,
    event: ink => `<path d="M0-24l7 14.3 15.8 2.3-11.4 11.1 2.7 15.7L0 12 -14.1 19.4l2.7-15.7L-22.8-7.4l15.8-2.3Z" fill="#fff" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><circle cx="23" cy="-20" r="3" fill="#fff" stroke="${ink}" stroke-width="2"/><circle cx="-24" cy="-17" r="2.2" fill="#fff" stroke="${ink}" stroke-width="1.8"/>`
  };
  function markFlat(type, big) {
    const [fill, ink, light] = MARK_COLOR[type];
    const top = tileTop(big);
    return `<path d="${top}" fill="${fill}" stroke="${fill}" stroke-width="8" stroke-linejoin="round"/><path d="${top}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round" transform="translate(0 -.4) scale(.82)"/><g transform="translate(0 -2) scale(.95 .58)">${MARK_SYMBOL[type](ink)}</g>`;
  }  const box3 = (x, w, h, front, side, top, d = 10) => `<path d="M${x + w} 0V${-h}L${x + w + d} ${-h - d * .7}V${-d * .7}Z" fill="${side}" ${O}/><path d="M${x} 0V${-h}H${x + w}V0Z" fill="${front}" ${O}/><path d="M${x} ${-h}L${x + d} ${-h - d * .7}H${x + w + d}L${x + w} ${-h}Z" fill="${top}" ${O}/>`;
  const BUILDINGS = {
    shop: () => `<ellipse cy="4" rx="46" ry="11" fill="#000" opacity=".1"/>${box3(-36, 66, 40, '#fff4f7', '#f6cbd6', '#ffe3ea')}${Array.from({ length: 7 }, (_, i) => `<path d="M${-38 + i * 10} -34h10l-1 9q-4 4-8 0Z" fill="${i % 2 ? '#fff' : '#f59eb5'}" stroke="#fff" stroke-width="1"/>`).join('')}<rect x="-30" y="-20" width="26" height="20" rx="2" fill="#cfe9fb" stroke="#fff" stroke-width="2"/><rect x="2" y="-21" width="20" height="21" rx="3" fill="#f07796"/><circle cx="17" cy="-10" r="1.6" fill="#fff"/><path d="M-27-6h6l1-6h-8Z" fill="#ffd76a"/><circle cx="-12" cy="-8" r="3.5" fill="#9ccaf5"/><g transform="translate(-3 -52)"><rect x="-22" y="-10" width="44" height="17" rx="8.5" fill="#f07796" stroke="#fff" stroke-width="2.5"/><text y="3.5" text-anchor="middle" class="tm-fac-sign">SHOP</text></g>`,
    hospital: () => `<ellipse cy="4" rx="48" ry="11" fill="#000" opacity=".1"/>${box3(-40, 34, 34, '#fffdfb', '#e6eef4', '#f4f8fb')}${box3(-8, 40, 56, '#ffffff', '#dde8f0', '#f4f8fb')}${[0, 1, 2].map(r => `<rect x="-2" y="${-48 + r * 12}" width="9" height="7" rx="1.5" fill="#bfe2f6"/><rect x="14" y="${-48 + r * 12}" width="9" height="7" rx="1.5" fill="#bfe2f6"/>`).join('')}<rect x="-34" y="-26" width="8" height="7" rx="1.5" fill="#bfe2f6"/><rect x="-20" y="-26" width="8" height="7" rx="1.5" fill="#bfe2f6"/><path d="M-30 0V-12H-16V0Z" fill="#9ccaf5"/><g transform="translate(13 -70)"><circle r="12" fill="#fff" stroke="#e95f6a" stroke-width="2.5"/><path d="M-3-8h6v5h5v6h-5v5h-6v-5h-5v-6h5Z" fill="#e95f6a"/></g>`,
    prison: () => `<ellipse cy="4" rx="50" ry="11" fill="#000" opacity=".1"/>${box3(-40, 70, 36, '#d9cfc9', '#b7aaa4', '#ebe3de')}<path d="M-40-36v-6h8v6M-26-36v-6h8v6M-12-36v-6h8v6M2-36v-6h8v6M16-36v-6h8v6" fill="#d9cfc9" stroke="#fff" stroke-width="2"/>${box3(-54, 16, 54, '#cbbfb9', '#a99c96', '#e2d9d4', 7)}<path d="M-56-54l10-10 10 10Z" fill="#8a6f6a" stroke="#fff" stroke-width="2"/><rect x="-24" y="-26" width="40" height="16" rx="3" fill="#5f4b48"/>${[-18, -10, -2, 6, 14].map(x => `<path d="M${x} -26V-10" stroke="#e9e1dc" stroke-width="2.5"/>`).join('')}<path d="M-6 0V-8h12V0" fill="#7d5c58"/><g transform="translate(-4 -56)"><rect x="-17" y="-10" width="34" height="17" rx="8.5" fill="#7d5c58" stroke="#fff" stroke-width="2.5"/><text y="3.5" text-anchor="middle" class="tm-fac-sign" style="font-size:11px;letter-spacing:2px">監獄</text></g>`,
    airport: () => `<ellipse cy="4" rx="54" ry="11" fill="#000" opacity=".1"/>${box3(-46, 64, 24, '#f4f9ff', '#cfe0f0', '#e8f2fc')}<path d="M-46-24Q-14-40 18-24Z" fill="#9ccaf5" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><rect x="-40" y="-17" width="52" height="10" rx="3" fill="#bfe2f6"/><path d="M-14 0V-7h12V0" fill="#7fb4e8"/>${box3(26, 12, 58, '#ffffff', '#d7e5f1', '#eef5fb', 6)}<path d="M22-58h22l-3 10H25Z" fill="#7fb4e8" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><path d="M33-62v-8" stroke="#9b8aa8" stroke-width="2"/><circle cx="33" cy="-71" r="2.6" fill="#f07796"/><g transform="translate(-20 -58) rotate(-14)"><path d="M-20 0h34q6 0 6 3t-6 3h-34q-3 0-3-3t3-3Z" fill="#fff" stroke="#7fb4e8" stroke-width="2"/><path d="M-2 1l-10-12h6l12 12ZM-2 5l-8 9h5l10-9Z" fill="#7fb4e8"/><path d="M-18 1l-5-6h4l5 6Z" fill="#f07796"/></g>`
  };
  // 大型設施地：在格子上加一圈金色框，和一般土地分得出來
  function facilityFrame(big, color) {
    // 一條清楚的虛線框，用該站的路線色
    const hw = big ? 74 : 64, hh = big ? 30 : 26, k = .8;
    const d = `M${-hw * k} -2L0 ${-2 - hh * k}L${hw * k} -2L0 ${-2 + hh * k}Z`;
    return `<path d="${d}" fill="none" stroke="${color}" stroke-width="4.5" stroke-dasharray="11 7" stroke-linecap="round" stroke-linejoin="round"/>`;
  }  function buildBadges() {
    const types = window.STATION_INFO?.typeOf;
    if (!types) return;
    nodes.forEach(n => {
      const g = $('station-' + n.id);
      if (!g) return;
      g.querySelectorAll(':scope>.tm-type-badge, :scope>.tm-building, :scope>.tm-frame').forEach(x => x.remove());
      let type = types(n.name);
      if (window.EVENT_DATA?.getStationType?.(n.name) === 'airport') type = 'airport';
      g.dataset.ptype = type;
      const pm = g.querySelector(':scope>.pm');
      const put = (cls, html, tf) => { const b = el('g', { class: cls + ' tm-added', transform: tf }); b.innerHTML = html; pm ? pm.after(b) : g.prepend(b); };
      if (BUILDINGS[type]) put('tm-building', BUILDINGS[type](), 'translate(0 6)');
      else if (MARK_COLOR[type]) put('tm-flat tm-type-badge', markFlat(type, (pm?.querySelector('.pm-top')?.getAttribute('d') || '').startsWith('M-74')), '');
      else if (type === 'facility') put('tm-frame', facilityFrame((pm?.querySelector('.pm-top')?.getAttribute('d') || '').startsWith('M-74'), colorOf(n.codes?.[0])), '');
    });
  }

  // ---- 地產：格子本身就是土地 ----
  // 買下：格子變成該角色顏色＋大頭圖樣；蓋房：角色顏色的房子＋旁邊角色牌；大型設施：重新繪製的設施＋角色牌
  const KIND_COLOR = { benben: '#45bfa7', baobao: '#f2809d', jamie: '#6fa6e6', bear: '#8c7bb3' };
  const KIND_IMG = { benben: 'assets/characters/standing/benben-standing-v1.png', baobao: 'assets/characters/standing/baobao-standing-v1.png', jamie: 'assets/characters/standing/jamie-standing-v1.png', bear: 'assets/characters/standing/bear-standing-v1.png' };
  const ownerInfo = i => {
    const p = players?.[i]; if (!p) return null;
    const kind = p.kind || KINDS[i % 4];
    return { kind, color: KIND_COLOR[kind] || p.color || '#f07796', img: KIND_IMG[kind] || KIND_IMG.benben, label: `${i + 1}P` };
  };
  const face = (img, size, cx = 0, cy = 0) => `<svg x="${cx - size / 2}" y="${cy - size / 2}" width="${size}" height="${size}" viewBox="190 90 874 874"><image href="${img}" width="1254" height="1254"/></svg>`;
  function ownerTag(o, x, y) {
    return `<g class="tm-owner-tag" transform="translate(${x} ${y})"><rect x="-23" y="-24" width="46" height="44" rx="12" fill="#fff" stroke="${o.color}" stroke-width="3.5"/>${face(o.img, 40, 0, -2)}<rect x="-15" y="-36" width="30" height="16" rx="8" fill="${o.color}" stroke="#fff" stroke-width="2"/><text y="-24" text-anchor="middle" class="tm-tag-text">${o.label}</text></g>`;
  }
  // 遮陽傘：直接用使用者提供的 assets/facilities/sunshade.png，立在格子正中央（不重畫、不依主人換色）
  function sunshadeSvg(c, big) {
    const w = big ? 150 : 130, h = Math.round(w * 1382 / 1138);
    return `<g class="tm-sunshade"><ellipse cx="0" cy="4" rx="${Math.round(w * .42)}" ry="10" fill="#000" opacity=".14"/><image href="assets/facilities/sunshade.png" x="${-w / 2}" y="${6 - h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet"/></g>`;
  }
  function houseSvg(c, x, y, s = 1) {
    const wall = mix(c, .78), side = mix(c, .55), roof = c, roofSide = mix(c, -.18);
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="2" rx="22" ry="6" fill="#000" opacity=".12"/><path d="M14 0V-18L24-24V-6Z" fill="${side}" ${O}/><path d="M-16 0V-20H14V0Z" fill="${wall}" ${O}/><path d="M-20-18L-1-36L18-18Z" fill="${roof}" ${O}/><path d="M-1-36L9-42L28-24L18-18Z" fill="${roofSide}" ${O}/><rect x="-11" y="-14" width="7" height="7" rx="1.5" fill="#bfe2f6"/><rect x="2" y="-11" width="7" height="11" rx="2" fill="${roofSide}"/></g>`;
  }
  const HOUSE_SPOTS = [[], [[0, 4]], [[-20, 0], [20, 8]], [[-30, 2], [0, -8], [30, 2]]];

  // 設施（依主人顏色上色），level 1~3 逐漸變大或加層
  function facilitySvg(type, level, c, construction) {
    const L = Math.max(1, Math.min(3, level || 1)), light = mix(c, .8), mid = mix(c, .5), dark = mix(c, -.2);
    const sh = (rx) => `<ellipse cy="4" rx="${rx}" ry="${(rx * .25).toFixed(0)}" fill="#000" opacity=".12"/>`;
    if (construction) return sh(46) + `<path d="M-36 0V-26H18V0Z" fill="#f4eee6" ${O}/><path d="M-36-26L-18-8M-18-26L0-8M0-26L18-8" stroke="#f2b84b" stroke-width="3"/><path d="M28 0V-92M28-92H-30M28-84L-4-92" stroke="${dark}" stroke-width="5" stroke-linecap="round"/><path d="M-26-92V-70" stroke="#9b8aa8" stroke-width="2"/><rect x="-32" y="-70" width="12" height="9" rx="2" fill="${c}"/><path d="M-40 0L-34-14L-28 0Z" fill="#ff9f5a" stroke="#fff" stroke-width="2"/><path d="M38 0L44-14L50 0Z" fill="#ff9f5a" stroke="#fff" stroke-width="2"/>`;
    if (type === 'hotel') {
      const h = 34 + L * 12; let win = '';
      for (let r = 0; r < Math.floor((h - 34) / 14); r++) for (let k = 0; k < 3; k++) win += `<rect x="${-17 + k * 12}" y="${-h + 22 + r * 14}" width="7" height="8" rx="2" fill="${(r + k) % 3 ? '#cfe9fb' : '#ffe08a'}"/>`;
      return sh(40) + `<path d="M22 0V${-h}L34 ${-h - 8}V-8Z" fill="${mid}" ${O}/><path d="M-24 0V${-h}H22V0Z" fill="${light}" ${O}/><path d="M-26 ${-h}L-14 ${-h - 8}H36L24 ${-h}Z" fill="${c}" ${O}/>${win}<path d="M-10 0V-14Q-1-22 8-14V0Z" fill="${dark}"/><path d="M-16-15H14" stroke="${c}" stroke-width="5" stroke-linecap="round"/><g transform="translate(-1 ${-h + 9})"><rect x="-22" y="-9" width="44" height="16" rx="8" fill="${c}" stroke="#fff" stroke-width="2.5"/><text y="3.5" text-anchor="middle" class="tm-fac-sign">HOTEL</text></g>${L >= 3 ? `<path d="M-1 ${-h - 22}l2 4 4 .5-3 3 .8 4.5-3.8-2-3.8 2 .8-4.5-3-3 4-.5Z" fill="#ffd76a" stroke="#fff" stroke-width="1.5"/>` : ''}`;
    }
    if (type === 'shoppingCenter') {
      const w = 34 + L * 6, h = 30 + (L >= 2 ? 16 : 0); let stripes = '';
      for (let i = 0; i < Math.round(w * 2 / 10); i++) stripes += `<path d="M${-w + i * 10} ${-h + 12}h10l-1 8q-4 4-8 0Z" fill="${i % 2 ? '#fff' : c}"/>`;
      return sh(w + 8) + `<path d="M${w} 0V${-h}L${w + 12} ${-h - 8}V-8Z" fill="${mid}" ${O}/><path d="M${-w} 0V${-h}H${w}V0Z" fill="${light}" ${O}/><path d="M${-w} ${-h}L${-w + 12} ${-h - 8}H${w + 12}L${w} ${-h}Z" fill="${c}" ${O}/>${stripes}<rect x="${-w + 6}" y="-16" width="${w * 2 - 12}" height="16" rx="2" fill="#cfe9fb"/><path d="M-6 0V-16M6 0V-16" stroke="#fff" stroke-width="2"/>${L >= 2 ? `<rect x="${-w + 8}" y="${-h + 2}" width="${w * 2 - 16}" height="6" rx="3" fill="#fff" opacity=".8"/>` : ''}<g transform="translate(0 ${-h - 22})"><path d="M-9-6h18l-2 14h-14Z" fill="#fff" stroke="${c}" stroke-width="2.5"/><path d="M-4-6v-2a4 4 0 0 1 8 0v2" fill="none" stroke="${c}" stroke-width="2.5"/></g>${L >= 3 ? `<circle cx="${w - 6}" cy="${-h - 14}" r="7" fill="#ffd76a" stroke="#fff" stroke-width="2"/><text x="${w - 6}" y="${-h - 10.5}" text-anchor="middle" class="tm-fac-sign" style="font-size:9px;fill:#7a5a1c">%</text>` : ''}`;
    }
    if (type === 'aiPark') {
      const h = 32 + L * 12;
      return sh(46) + `<path d="M-40 0V-20H-4V0Z" fill="${light}" ${O}/><path d="M-40-20Q-22-44-4-20Z" fill="#cfe9fb" ${O}/><path d="M-30-24Q-22-34-14-24" fill="none" stroke="#fff" stroke-width="2"/><path d="M20 0V${-h}L30 ${-h - 7}V-7Z" fill="${mid}" ${O}/><path d="M0 0V${-h}H20V0Z" fill="${c}" ${O}/>${Array.from({ length: Math.floor((h - 12) / 10) }, (_, i) => `<path d="M4 ${-h + 10 + i * 10}H16" stroke="#fff" stroke-width="2.5" opacity=".75"/>`).join('')}<path d="M10 ${-h}V${-h - 18}" stroke="${dark}" stroke-width="3"/><circle cx="10" cy="${-h - 20}" r="4" fill="#ffd76a" stroke="#fff" stroke-width="1.5"/><g transform="translate(-22 -48)"><rect x="-10" y="-10" width="20" height="20" rx="4" fill="#fff" stroke="${c}" stroke-width="2.5"/><text y="4" text-anchor="middle" class="tm-fac-sign" style="fill:${dark};font-size:9px">AI</text>${[-6, 0, 6].map(k => `<path d="M${k} -10v-4M${k} 10v4M-10 ${k}h-4M10 ${k}h4" stroke="${c}" stroke-width="1.6"/>`).join('')}</g>`;
    }
    if (type === 'hotSpring') {
      const w = 30 + L * 5;
      return sh(w + 10) + `<ellipse cx="${-w + 4}" cy="-2" rx="16" ry="7" fill="#bfe2f6" stroke="#fff" stroke-width="2.5"/><path d="M${w - 8} 0V-26L${w + 2}-32V-6Z" fill="${mid}" ${O}/><path d="M-8 0V-28H${w - 8}V0Z" fill="${light}" ${O}/><path d="M-16-26Q-4-30 0-44H${w - 16}Q${w - 12}-30 ${w + 4}-26Z" fill="${c}" ${O}/><path d="M${(w - 20) / 2 - 5} 0V-14H${(w - 20) / 2 + 9}V0Z" fill="${dark}"/><g transform="translate(${-w + 4} -16)" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M-6 0q-4-6 0-12t0-12"/><path d="M2 0q-4-6 0-12t0-12"/><path d="M10 0q-4-6 0-12t0-12" opacity="${L >= 2 ? 1 : 0}"/></g><g transform="translate(${(w - 8) / 2 - 4} -54)"><circle r="10" fill="#fff" stroke="${c}" stroke-width="2.5"/><text y="5" text-anchor="middle" style="font-size:13px">♨</text></g>`;
    }
    if (type === 'goddessPool') {
      return sh(48) + `<ellipse cy="-6" rx="46" ry="16" fill="#bfe2f6" stroke="#fff" stroke-width="3.5"/><ellipse cy="-8" rx="30" ry="9" fill="#d9f0fb"/><path d="M-26-10q6-3 12 0M8-4q6-3 12 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-6-12V-22H6V-12Z" fill="#fff" ${O}/><path d="M-8-22Q0-62 8-22Z" fill="${light}" stroke="#fff" stroke-width="2.5"/><circle cy="-52" r="7" fill="#ffe8d6" stroke="#fff" stroke-width="2"/><path d="M-7-56l3-6 4 4 4-4 3 6Z" fill="#ffd76a" stroke="#fff" stroke-width="1.5"/><path d="M-8-38L-22-50M8-38L22-50" stroke="${c}" stroke-width="3" stroke-linecap="round"/><path d="M-26-54l4 6-6 2ZM26-54l-4 6 6 2Z" fill="#ffd76a" stroke="#fff" stroke-width="1.2"/><circle cx="-30" cy="-26" r="2.5" fill="#fff"/><circle cx="32" cy="-30" r="2" fill="#fff"/>`;
    }
    return '';
  }

  const tileTop = big => { const hw = big ? 74 : 64, hh = big ? 30 : 26; return `M${-hw} -2L0 ${-2 - hh}L${hw} -2L0 ${-2 + hh}Z`; };
  let lastOwn = '', lastOwnCount = 0;
  function syncOwnership() {
    let ps = {}, fs = {};
    try { ps = propertyState || {}; fs = facilityState || {}; } catch (e) {}
    const sig = JSON.stringify([ps, fs, (players || []).map(p => p.kind)]);
    // 地圖重畫（draw）會把地產標記清掉；資料沒變但標記不見時也要補畫
    if (sig === lastOwn && document.querySelectorAll('.tm-own').length >= lastOwnCount) return;
    lastOwn = sig;
    document.querySelectorAll('.tm-own').forEach(x => x.remove());
    document.querySelectorAll('#tiles .station[data-owned]').forEach(g => { delete g.dataset.owned; g.style.removeProperty('--own'); });
    const draw = (g, html, color, kind) => {
      const own = el('g', { class: 'tm-own tm-added' });
      own.innerHTML = html;
      const pm = g.querySelector(':scope>.pm');
      pm ? pm.after(own) : g.prepend(own);
      g.dataset.owned = kind;
      g.style.setProperty('--own', color);
      lastOwnCount++;
    };
    lastOwnCount = 0;
    for (const [id, st] of Object.entries(ps)) {
      if (!st || st.owner == null) continue;
      const g = $('station-' + id), o = ownerInfo(Number(st.owner));
      if (!g || !o) continue;
      const big = (g.querySelector('.pm-top')?.getAttribute('d') || '').startsWith('M-74');
      const houses = Math.min(3, st.houses || 0);
      let html = `<path d="${tileTop(big)}" fill="${mix(o.color, .7)}" stroke="${mix(o.color, .7)}" stroke-width="10" stroke-linejoin="round"/><path d="${tileTop(big)}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" transform="scale(.8)"/>`;
      if (!houses) html += `<g transform="translate(0 -3) scale(1 .6)">${face(o.img, 84)}</g>`;
      else { html += HOUSE_SPOTS[houses].map(([x, y]) => houseSvg(o.color, x, y)).join('') + ownerTag(o, 92, -34); }
      draw(g, html, o.color, houses ? 'house' : 'land');
    }
    for (const [name, st] of Object.entries(fs)) {
      if (!st || st.owner == null) continue;
      const n = nodes.find(x => x.name === name), g = n && $('station-' + n.id), o = ownerInfo(Number(st.owner));
      if (!g || !o) continue;
      const special = window.COMMERCE_DATA?.specialFacilities?.[name];
      const type = special ? special.type : st.type;
      const big = (g.querySelector('.pm-top')?.getAttribute('d') || '').startsWith('M-74');
      let html = `<path d="${tileTop(big)}" fill="${mix(o.color, .7)}" stroke="${mix(o.color, .7)}" stroke-width="10" stroke-linejoin="round"/>`;
      if (type === 'sunshade') { g.dataset.sunshade = '1'; html += sunshadeSvg(o.color, big) + ownerTag(o, 92, -34); }
      else { delete g.dataset.sunshade; html += `<g class="tm-facility">${facilitySvg(type, st.level, o.color, st.type === 'aiPark' && !st.constructed)}</g>` + ownerTag(o, 94, -34); }
      draw(g, html, o.color, 'facility');
    }
  }
  // 從 (ax,ay) 附近繞圈找一個放得下 box 的位置
  function findSpot(ax, ay, box, maxR = 700) {
    for (let r = 0; r <= maxR; r += 30) {
      const steps = r ? Math.ceil(2 * Math.PI * r / 40) : 1;
      for (let i = 0; i < steps; i++) {
        const a = i / steps * Math.PI * 2, x = ax + Math.cos(a) * r, y = ay + Math.sin(a) * r;
        if (freeBox(x + box[0], y + box[1], x + box[2], y + box[3])) { markBox(x + box[0], y + box[1], x + box[2], y + box[3]); return [Math.round(x), Math.round(y)]; }
      }
    }
    return null;
  }

  // ---- 地標 ----
  function tower101(x, y) {
    let s = `<g class="tm-landmark" transform="translate(${x} ${y})"><ellipse cy="8" rx="70" ry="16" fill="#e3b9c3" opacity=".5"/>`;
    s += `<path d="M-34 0L-26-60H26L34 0Z" fill="#8fc9c6"/><path d="M0 0V-60H26L34 0Z" fill="#76b4b2"/>`;
    for (let i = 0; i < 7; i++) { const y0 = -60 - i * 30; s += `<path d="M-22 ${y0}L-30 ${y0 - 30}H30L22 ${y0}Z" fill="#a6d8d4"/><path d="M0 ${y0}V${y0 - 30}H30L22 ${y0}Z" fill="#86c2bf"/><path d="M-30 ${y0 - 30}H30" stroke="#fff" stroke-width="3"/>`; }
    s += `<path d="M-16-270L-10-300H10L16-270Z" fill="#a6d8d4"/><path d="M0-300V-350" stroke="#86c2bf" stroke-width="6" stroke-linecap="round"/><circle cy="-352" r="6" fill="#ff8aa6"/>`;
    s += `<text y="44" text-anchor="middle" class="tm-mark-label">臺北 101</text></g>`;
    return s;
  }
  function ferris(x, y) {
    const r = 92, cabins = Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<line x1="0" y1="0" x2="${(Math.cos(a) * r).toFixed(1)}" y2="${(Math.sin(a) * r).toFixed(1)}" stroke="#f3b8c6" stroke-width="3"/><circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r + 9).toFixed(1)}" r="11" fill="${['#ff9fb5', '#9ccaf5', '#ffd76a', '#8fd9b6'][i % 4]}" stroke="#fff" stroke-width="3"/>`; }).join('');
    return `<g class="tm-landmark" transform="translate(${x} ${y})"><ellipse cy="${r + 32}" rx="80" ry="14" fill="#e3b9c3" opacity=".5"/><path d="M-50 ${r + 30}L0 0L50 ${r + 30}" fill="none" stroke="#c9a3b5" stroke-width="9" stroke-linejoin="round"/><circle r="${r}" fill="none" stroke="#f08aa5" stroke-width="7"/><circle r="${r - 22}" fill="none" stroke="#f7c3d0" stroke-width="3"/>${cabins}<circle r="13" fill="#fff" stroke="#f08aa5" stroke-width="5"/></g>`;
  }
  function runway(x, y) {
    return `<g class="tm-landmark" transform="translate(${x} ${y}) rotate(-6)"><rect x="-300" y="-40" width="600" height="80" rx="40" fill="#ece1ea"/><rect x="-300" y="-40" width="600" height="80" rx="40" fill="none" stroke="#fff" stroke-width="6"/><path d="M-250 0H250" stroke="#fff" stroke-width="7" stroke-dasharray="36 28"/><g transform="translate(150 -78) rotate(-12)"><path d="M-46 0L40-6Q58 0 40 6Z M-6-4L-22-38H-8L18-4Z M-6 4L-22 38H-8L18 4Z M-44-2L-56-20H-46L-30-2Z" fill="#9ccaf5" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g></g>`;
  }
  // 南港軟體園區：玻璃辦公大樓群
  function officePark(x, y) {
    const tower = (tx, w, h, c, side) => {
      let win = ''; for (let r = 0; r < Math.floor((h - 14) / 14); r++) win += `<path d="M${tx - w / 2 + 5} ${-h + 12 + r * 14}H${tx + w / 2 - 5}" stroke="#fff" stroke-width="4" opacity=".7"/>`;
      return `<path d="M${tx + w / 2} 0V${-h}L${tx + w / 2 + 12} ${-h - 8}V-8Z" fill="${side}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M${tx - w / 2} 0V${-h}H${tx + w / 2}V0Z" fill="${c}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M${tx - w / 2} ${-h}L${tx - w / 2 + 12} ${-h - 8}H${tx + w / 2 + 12}L${tx + w / 2} ${-h}Z" fill="#eef7ff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>${win}`;
    };
    return `<g class="tm-landmark" transform="translate(${x} ${y})"><ellipse cy="8" rx="105" ry="18" fill="#c98a9a" opacity=".2"/>${tower(-52, 44, 120, '#a9d0f0', '#86b6df')}${tower(40, 50, 180, '#9ccaf5', '#78aee3')}${tower(-6, 40, 80, '#c9e3f7', '#a3c8e8')}<g transform="translate(40 -196)"><rect x="-26" y="-11" width="52" height="18" rx="9" fill="#7fb4e8" stroke="#fff" stroke-width="2.5"/><text y="3" text-anchor="middle" class="tm-fac-sign">TECH</text></g><path d="M-96 2H96" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
  }
  function compass(x, y) {
    return `<g class="tm-landmark" transform="translate(${x} ${y}) scale(.85)"><circle r="120" fill="#fff" opacity=".7"/><circle r="104" fill="none" stroke="#f3c6d1" stroke-width="4" stroke-dasharray="8 10"/><path d="M0-96L22 0L0 96L-22 0Z" fill="#f7c3d0"/><path d="M0-96L22 0H-22Z" fill="#f07796"/><path d="M-96 0L0 22L96 0L0-22Z" fill="#fde3ea" opacity=".9"/><circle r="12" fill="#fff" stroke="#f07796" stroke-width="5"/><text y="-122" text-anchor="middle" class="tm-mark-label" style="font-size:34px">N</text></g>`;
  }

  // ---- 城市點綴（粉彩、白色描邊，和月台格同一種貼紙感） ----
  const WALLS = ['#fff3e3', '#ffe2ea', '#e2efff', '#e3f6ec', '#fff4c4', '#efe6ff'];
  const ROOFS = ['#f4877f', '#7fb4e8', '#f2b84b', '#b49ad8', '#f59eb5', '#6fc7a8'];
  const CROWNS = [['#8fd3a4', '#74c08c'], ['#ffb3c7', '#f590ad'], ['#ffc27a', '#f4a555'], ['#7ccac2', '#5db3aa'], ['#c4de86', '#a7c968'], ['#c9b3ec', '#ad93dc']];
  const O = 'stroke="#fff" stroke-width="3" stroke-linejoin="round"';
  const shadow = (rx, ry = rx * .26) => `<ellipse cy="3" rx="${rx}" ry="${ry.toFixed(1)}" fill="#c98a9a" opacity=".22"/>`;
  const DECOR = {
    house: { box: [-36, -66, 46, 10], draw: () => { const w = pick(WALLS), r = pick(ROOFS);
      return shadow(38) + `<path d="M22 0V-30L36-40V-10Z" fill="${mix(w, -.08)}" ${O}/><path d="M-24 0V-32H22V0Z" fill="${w}" ${O}/><path d="M-30-28L-1-56L28-28Z" fill="${r}" ${O}/><path d="M-1-56L14-66L42-38L28-28Z" fill="${mix(r, -.15)}" ${O}/><rect x="-16" y="-24" width="10" height="9" rx="2" fill="#9fd0f0"/><rect x="4" y="-17" width="10" height="17" rx="3" fill="${mix(r, -.1)}"/>`; } },
    apartment: { box: [-30, -128, 40, 10], draw: () => { const w = pick(WALLS), h = 70 + Math.floor(rng() * 3) * 16, cols = 3, rows = Math.floor((h - 14) / 18);
      let win = ''; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) win += `<rect x="${-19 + c * 13}" y="${-h + 10 + r * 18}" width="8" height="10" rx="2" fill="${(r + c) % 4 ? '#a9d6f3' : '#ffe08a'}"/>`;
      return shadow(36) + `<path d="M24 0V${-h}L36 ${-h - 8}V-8Z" fill="${mix(w, -.08)}" ${O}/><path d="M-24 0V${-h}H24V0Z" fill="${w}" ${O}/><path d="M-24 ${-h}L-12 ${-h - 8}H36L24 ${-h}Z" fill="${mix(w, -.04)}" ${O}/>${win}<g transform="translate(6 ${-h - 4})"><rect x="-8" y="-16" width="16" height="14" rx="3" fill="#cfd8e6" stroke="#fff" stroke-width="2"/><path d="M-6-2V4M6-2V4" stroke="#b9c3d3" stroke-width="2"/></g>`; } },
    shop: { box: [-36, -54, 44, 10], draw: () => { const w = pick(WALLS), a = pick(['#f4877f', '#6fc7a8', '#7fb4e8', '#f2b84b']);
      let stripes = ''; for (let i = 0; i < 6; i++) stripes += `<path d="M${-30 + i * 10} -34H${-20 + i * 10}L${-21 + i * 10} -24Q${-25 + i * 10} -20 ${-29 + i * 10} -24Z" fill="${i % 2 ? '#fff' : a}"/>`;
      return shadow(38) + `<path d="M28 0V-34L38-41V-7Z" fill="${mix(w, -.08)}" ${O}/><path d="M-28 0V-46H28V0Z" fill="${w}" ${O}/><rect x="-22" y="-44" width="44" height="9" rx="3" fill="${a}"/>${stripes}<rect x="-20" y="-20" width="18" height="20" rx="2" fill="#bfe2f6"/><rect x="4" y="-20" width="16" height="20" rx="2" fill="${mix(a, .35)}"/>`; } },
    tea: { box: [-26, -62, 30, 10], draw: () => {
      return shadow(28) + `<path d="M-20 0V-30H20V0Z" fill="#fff1dc" ${O}/><path d="M-24-30H24L20-38H-20Z" fill="#f59eb5" ${O}/><g transform="translate(0 -50)"><path d="M-9-10H9L6 10H-6Z" fill="#f6d7a8" stroke="#fff" stroke-width="2.5"/><path d="M-10-10H10" stroke="#f59eb5" stroke-width="3"/><path d="M2-10L6-20" stroke="#f4877f" stroke-width="2.5" stroke-linecap="round"/><circle cx="-2" cy="6" r="1.8" fill="#6b4a3a"/><circle cx="2" cy="4" r="1.8" fill="#6b4a3a"/></g><rect x="-14" y="-24" width="28" height="12" rx="3" fill="#ffd9e3"/>`; } },
    temple: { box: [-46, -70, 46, 10], draw: () => {
      return shadow(46) + `<path d="M-34 0V-26H34V0Z" fill="#f08a73" ${O}/><rect x="-8" y="-18" width="16" height="18" rx="2" fill="#c45a48"/><path d="M-44-24Q-30-28-28-36H28Q30-28 44-24Z" fill="#f2b84b" ${O}/><path d="M-22-36V-46H22V-36Z" fill="#f08a73" ${O}/><path d="M-32-44Q-20-46-18-54H18Q20-46 32-44Z" fill="#f2b84b" ${O}/><path d="M-12-54Q0-66 12-54" fill="none" stroke="#e46a5a" stroke-width="4" stroke-linecap="round"/><circle cx="-26" cy="-12" r="4" fill="#ff6b6b"/><circle cx="26" cy="-12" r="4" fill="#ff6b6b"/>`; } },
    tree: { box: [-24, -70, 24, 8], draw: () => { const [c, d] = pick(CROWNS), s = .85 + rng() * .35;
      return `<g transform="scale(${s.toFixed(2)})">${shadow(20)}<path d="M0 0V-24" stroke="#c49a7a" stroke-width="6" stroke-linecap="round"/><circle cy="-40" r="20" fill="${c}" ${O}/><circle cx="-8" cy="-46" r="8" fill="#fff" opacity=".35"/><path d="M6-30a14 14 0 0 0 12-12" fill="none" stroke="${d}" stroke-width="4" stroke-linecap="round"/></g>`; } },
    pine: { box: [-22, -72, 22, 8], draw: () => { const [c, d] = pick([CROWNS[0], CROWNS[3], CROWNS[4], CROWNS[5]]);
      return shadow(18) + `<path d="M0 0V-14" stroke="#c49a7a" stroke-width="6" stroke-linecap="round"/><path d="M-20-12L0-42L20-12Z" fill="${d}" ${O}/><path d="M-16-32L0-62L16-32Z" fill="${c}" ${O}/>`; } },
    blossom: { box: [-30, -66, 30, 8], draw: () => { const [c, d] = pick([CROWNS[1], CROWNS[2], CROWNS[5]]);
      return shadow(26) + `<path d="M0 0V-22M0-16L-10-28M0-18L10-30" stroke="#c49a7a" stroke-width="5" stroke-linecap="round"/><circle cx="-14" cy="-34" r="13" fill="${d}" ${O}/><circle cx="14" cy="-34" r="13" fill="${d}" ${O}/><circle cy="-44" r="16" fill="${c}" ${O}/><circle cx="-5" cy="-49" r="5" fill="#fff" opacity=".5"/>`; } },
    lamp: { box: [-12, -64, 14, 6], draw: () => shadow(10) + `<path d="M0 0V-50Q0-58 8-58" fill="none" stroke="#9b8aa8" stroke-width="4" stroke-linecap="round"/><circle cx="9" cy="-55" r="6" fill="#ffe08a" stroke="#fff" stroke-width="2"/><circle cx="9" cy="-55" r="12" fill="#ffe08a" opacity=".3"/>` },
    bus: { box: [-34, -52, 36, 8], draw: () => shadow(34) + `<path d="M-26 0V-34M22 0V-34" stroke="#9b8aa8" stroke-width="4"/><path d="M-32-36H30L26-44H-28Z" fill="#7fb4e8" ${O}/><rect x="-18" y="-14" width="32" height="6" rx="3" fill="#c9a3b5"/><g transform="translate(30 0)"><path d="M0 0V-38" stroke="#9b8aa8" stroke-width="3"/><circle cy="-42" r="7" fill="#f4877f" stroke="#fff" stroke-width="2"/></g>` },
    bike: { box: [-26, -36, 26, 6], draw: () => shadow(24) + `<circle cx="-13" cy="-11" r="10" fill="none" stroke="#7d6b8a" stroke-width="3"/><circle cx="13" cy="-11" r="10" fill="none" stroke="#7d6b8a" stroke-width="3"/><path d="M-13-11L-3-26H10L13-11M-3-26L0-11L10-26M-5-29H2M10-26L12-32H17" fill="none" stroke="#f5a623" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` },
    mailbox: { box: [-22, -42, 22, 6], draw: () => shadow(20) + `<rect x="-17" y="-34" width="14" height="30" rx="6" fill="#4caf7a" ${O}/><rect x="3" y="-34" width="14" height="30" rx="6" fill="#e85d5d" ${O}/><path d="M-14-26H-6M6-26H14" stroke="#fff" stroke-width="2.5"/>` },
    scooter: { box: [-26, -34, 26, 6], draw: () => { const c = pick(['#9ccaf5', '#ffb0c2', '#ffd76a', '#8fd9b6']);
      return shadow(22) + `<circle cx="-14" cy="-8" r="7" fill="#7d6b8a"/><circle cx="14" cy="-8" r="7" fill="#7d6b8a"/><path d="M-20-12Q-20-24-6-24H6L10-12Z" fill="${c}" ${O}/><path d="M10-12L14-30H20" fill="none" stroke="#7d6b8a" stroke-width="3.5" stroke-linecap="round"/><rect x="-14" y="-30" width="14" height="6" rx="3" fill="#7d6b8a"/>`; } },
    flowers: { box: [-30, -20, 30, 6], draw: () => { let f = ''; for (let i = 0; i < 5; i++) f += `<circle cx="${-18 + i * 9}" cy="${-14 - (i % 2) * 3}" r="4.5" fill="${['#ff9fb5', '#ffd76a', '#c9b3ec', '#ff9fb5', '#9ccaf5'][i]}" stroke="#fff" stroke-width="1.5"/>`;
      return shadow(28) + `<rect x="-26" y="-10" width="52" height="12" rx="6" fill="#e8c4a8" ${O}/><path d="M-22-10Q0-20 22-10" fill="#a7d99a"/>${f}`; } },
    bench: { box: [-24, -26, 24, 6], draw: () => shadow(22) + `<path d="M-18 0V-10M18 0V-10" stroke="#9b8aa8" stroke-width="3"/><rect x="-22" y="-14" width="44" height="6" rx="3" fill="#f2b84b" ${O}/><rect x="-22" y="-24" width="44" height="6" rx="3" fill="#f2b84b" ${O}/>` }
  };
  const URBAN = [['house', 20], ['apartment', 20], ['shop', 10], ['tea', 5], ['temple', 3], ['tree', 12], ['blossom', 6], ['pine', 3], ['lamp', 5], ['bus', 4], ['bike', 4], ['mailbox', 3], ['scooter', 3], ['flowers', 2]];
  const RURAL = [['tree', 26], ['blossom', 14], ['pine', 16], ['house', 14], ['flowers', 8], ['bench', 6], ['lamp', 4], ['bike', 4], ['temple', 3], ['tea', 3], ['apartment', 2]];
  const weighted = list => { let t = list.reduce((a, b) => a + b[1], 0) * rng(); for (const [k, w] of list) if ((t -= w) < 0) return k; return list[0][0]; };

  function buildBackdrop() {
    const map = document.getElementById('map');
    if (!map || document.getElementById('tmBackdrop')) return;
    if (typeof nodes === 'undefined' || !nodes?.length) return;
    seed = 20261220;
    const B = { x: 120, y: 130, w: 4580, h: 4620 };
    // 先畫所有河岸、再畫所有水面，支流與主流交會處才不會出現河岸接縫
    const rd = RIVERS.map(r => smooth(r.pts));
    const riverSvg = RIVERS.map((r, i) => `<path d="${rd[i]}" class="tm-river-bank" stroke-width="${r.w * 2 + 14}"/>`).join('')
      + RIVERS.map((r, i) => `<path id="tmRiver${i}" d="${rd[i]}" class="tm-river" stroke-width="${r.w * 2}"/>`).join('')
      + RIVERS.map((r, i) => `<path d="${rd[i]}" class="tm-river-core" stroke-width="${Math.round(r.w * 1.2)}"/>`).join('')
      + RIVERS.map((r, i) => `<path d="${rd[i]}" class="tm-river-glint"/>`).join('');
    const riverLabels = RIVERS.map((r, i) => `<text class="tm-river-label" dy="11" style="font-size:${Math.min(32, r.w + 8)}px"><textPath href="#tmRiver${i}" startOffset="${r.label}%" text-anchor="middle">${r.name}</textPath></text>`).join('');
    const hillTrees = (x, y, n) => Array.from({ length: n }, (_, i) => { const a = i * 2.39, rr = 22 * Math.sqrt(i); const [c] = CROWNS[[0, 3, 1, 4, 2, 0, 3][i % 7]]; return `<circle cx="${(x + Math.cos(a) * rr).toFixed(0)}" cy="${(y + Math.sin(a) * rr * .55).toFixed(0)}" r="13" fill="${c}" stroke="#fff" stroke-width="2.5"/>`; }).join('');
    const mountains = [
      hill(2350, 1170, 420, 360, '#dcefd6'), hill(2980, 1180, 520, 470, '#d1eacb'), hill(3600, 1170, 380, 300, '#dcefd6'),
      hill(2680, 1200, 330, 250, '#c6e4bf'), hill(3260, 1210, 300, 220, '#bfe1b8')
    ].join('') + hillTrees(2700, 1120, 9) + hillTrees(3330, 1130, 7) + `<text x="2980" y="900" class="tm-area-label">陽明山</text>`;
    const southHills = hill(4300, 4600, 420, 300, '#dcefd6') + hill(4040, 4620, 280, 200, '#c9e6c2') + hillTrees(4320, 4500, 8) + `<text x="4300" y="4420" class="tm-area-label small">貓空</text>` +
      hill(4330, 3440, 260, 200, '#d3ebcc') + hill(4520, 3460, 200, 150, '#c6e4bf') + hillTrees(4360, 3380, 5) + `<text x="4380" y="3240" class="tm-area-label small">象山</text>`;

    // 先把河道放進暫存 svg 量長度，建立佔位網格
    const probe = document.createElementNS(NS, 'svg');
    probe.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden');
    document.body.append(probe);
    const riverEls = RIVERS.map(r => { const p = el('path', { d: smooth(r.pts) }); probe.append(p); return [p, r.w]; });
    buildOccupancy(riverEls);
    probe.remove();
    // 山區與山名不放點綴
    [[1930, 700, 4000, 1230], [3760, 4230, 4720, 4700], [4070, 3190, 4720, 3470], [2700, 830, 3260, 920]].forEach(b => markBox(...b));
    buildBadges();

    const items = [];   // [y, svg]：依 y 排序，前面的物件蓋住後面的
    const place = (name, ax, ay, box, svgFn, maxR) => { const s = findSpot(ax, ay, box, maxR); if (s) items.push([s[1], svgFn(s[0], s[1])]); return s; };
    try {
      const n101 = nodes.find(n => n.name === '臺北101/世貿'), air = nodes.find(n => n.name === '松山機場'), jn = nodes.find(n => n.name === '劍南路');
      if (n101) place('101', n101.x + 150, n101.y + 120, [-75, -365, 75, 52], tower101, 900);
      if (air) place('runway', air.x + 430, air.y + 120, [-335, -140, 335, 60], runway, 500);
      if (jn) place('ferris', jn.x + 220, jn.y - 170, [-108, -108, 108, 136], ferris, 600);
      const soft = nodes.find(n => n.name === '南港軟體園區');
      if (soft) place('office', soft.x - 250, soft.y + 30, [-104, -214, 104, 22], officePark, 500);
      const park = nodes.find(n => n.name === '大安森林公園');
      if (park) place('park', park.x, park.y + 260, [-170, -95, 170, 95], (x, y) => `<rect x="${x - 160}" y="${y - 88}" width="320" height="176" rx="50" fill="#dcf0d3" stroke="#fff" stroke-width="8"/>` + hillTrees(x - 70, y - 5, 6) + hillTrees(x + 70, y + 5, 5), 400);
    } catch (e) {}
    place('compass', 330, 4520, [-110, -140, 110, 110], compass, 500);

    // 城市點綴：依距離車站遠近決定是市區（房子多）還是郊區（樹多）
    const STEP = 118;
    for (let gy = 260; gy < 4650; gy += STEP) for (let gx = 240; gx < 4600; gx += STEP) {
      if (rng() > .5) continue;
      const x = gx + (rng() - .5) * 90, y = gy + (rng() - .5) * 90;
      let dmin = 1e9; for (const n of nodes) { const d = Math.hypot(n.x - x, n.y - y); if (d < dmin) dmin = d; }
      const kind = weighted(dmin < 480 ? URBAN : RURAL), def = DECOR[kind], b = def.box;
      if (!freeBox(x + b[0] - 12, y + b[1] - 8, x + b[2] + 12, y + b[3] + 8)) continue;
      markBox(x + b[0] - 12, y + b[1] - 8, x + b[2] + 12, y + b[3] + 8);
      const flip = rng() < .5 && kind !== 'bus' ? ' scale(-1 1)' : '';
      items.push([y, `<g class="tm-decor" transform="translate(${x.toFixed(0)} ${y.toFixed(0)})${flip}">${def.draw()}</g>`]);
    }
    items.sort((a, b) => a[0] - b[0]);

    const clouds = [[1050, 420, 1], [3950, 980, .8], [560, 1900, .7], [4250, 4120, .7]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" class="tm-cloud"><ellipse rx="110" ry="40"/><ellipse cx="-50" cy="-24" rx="60" ry="44"/><ellipse cx="40" cy="-34" rx="70" ry="54"/></g>`).join('');
    const html = `<g id="tmBackdrop" class="tm-added" aria-hidden="true">
      <defs>
        <pattern id="tmBlocks" width="140" height="140" patternUnits="userSpaceOnUse"><rect x="9" y="9" width="122" height="122" rx="24" fill="#fcefe9"/></pattern>
        <radialGradient id="tmUrbanGrad"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".6" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <mask id="tmUrban" maskUnits="userSpaceOnUse" x="0" y="0" width="4800" height="4800"><rect width="4800" height="4800" fill="#000"/>
          <ellipse cx="2650" cy="2750" rx="1650" ry="1150" fill="url(#tmUrbanGrad)"/><ellipse cx="1050" cy="3150" rx="760" ry="680" fill="url(#tmUrbanGrad)"/><ellipse cx="2550" cy="4000" rx="850" ry="520" fill="url(#tmUrbanGrad)"/><ellipse cx="3600" cy="1600" rx="900" ry="380" fill="url(#tmUrbanGrad)"/></mask>
      </defs>
      <rect x="${B.x - 10}" y="${B.y + 60}" width="${B.w + 20}" height="${B.h}" rx="150" fill="#d9a6b2" opacity=".35"/>
      <rect x="${B.x}" y="${B.y + 34}" width="${B.w}" height="${B.h}" rx="140" fill="#f2c4cf"/>
      <rect x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}" rx="140" fill="#fff8f2"/>
      <rect x="${B.x + 40}" y="${B.y + 40}" width="${B.w - 80}" height="${B.h - 80}" rx="110" fill="none" stroke="#f6d3dc" stroke-width="6" stroke-dasharray="2 22" stroke-linecap="round"/>
      <rect x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}" rx="140" fill="url(#tmBlocks)" mask="url(#tmUrban)"/>
      ${mountains}${southHills}${riverSvg}${riverLabels}
      ${items.map(i => i[1]).join('')}${clouds}
    </g>`;
    const tmp = document.createElementNS(NS, 'svg');
    tmp.innerHTML = html;
    const node = tmp.firstElementChild;
    const after = map.querySelector('defs');
    map.insertBefore(node, after ? after.nextSibling : map.firstChild);
  }

  // ---- 標題列：回合框＋LED 跑馬燈 ----
  function buildHeader() {
    const brand = document.querySelector('header .brand');
    if (!brand || document.getElementById('tmLed')) return;
    brand.insertAdjacentHTML('afterend',
      '<div class="tm-round tm-added"><small>ROUND</small><b id="tmRound">01</b></div>' +
      '<div class="tm-led tm-added"><span class="tm-nx">播報</span><div class="tm-run"><span id="tmLed"></span></div></div>');
  }

  // ---- 悠遊卡玩家卡 ----
  const KINDS = ['benben', 'baobao', 'jamie', 'bear'];
  function landCount(i) {
    let n = 0;
    try {
      for (const s of Object.values(propertyState || {})) if (s && s.owner != null && Number(s.owner) === i) n++;
      for (const s of Object.values(facilityState || {})) if (s && s.owner != null && Number(s.owner) === i) n++;
    } catch (e) {}
    return n;
  }
  function syncPlayers() {
    document.querySelectorAll('.players .player').forEach((btn, i) => {
      const idx = Number(btn.dataset.player ?? i);
      const src = btn.querySelector('img')?.getAttribute('src') || '';
      const kind = KINDS.find(k => src.includes(k)) || KINDS[idx % 4];
      if (btn.dataset.kind !== kind) btn.dataset.kind = kind;
      if (!btn.querySelector('.tm-chip')) btn.insertAdjacentHTML('beforeend', `<i class="tm-chip tm-added" aria-hidden="true"></i><span class="tm-pno tm-added"></span><span class="tm-land tm-added"></span>`);
      const pno = btn.querySelector('.tm-pno'); if (pno.textContent !== `${idx + 1}P`) pno.textContent = `${idx + 1}P`;
      const land = btn.querySelector('.tm-land'), txt = `🏠 ${landCount(idx)} 格`;
      if (land.textContent !== txt) land.textContent = txt;
      const label = btn.querySelector('.balance small');
      if (label && label.textContent !== '現金') { label.dataset.orig = label.textContent; label.textContent = '現金'; }
    });
  }
  let lastCodes = '';
  function syncCodes() {
    const txt = (document.getElementById('stationCodes')?.textContent || '').trim();
    if (txt === lastCodes && document.getElementById('tmCodes')) return;
    lastCodes = txt;
    let box = document.getElementById('tmCodes');
    if (!box) { box = document.createElement('div'); box.id = 'tmCodes'; box.className = 'tm-codes tm-added'; document.querySelector('.station-title')?.prepend(box); }
    box.innerHTML = txt.split('·').map(s => s.trim()).filter(Boolean).map(c => `<i style="background:${colorOf(c)};color:${LINE_NAME_INK[lineOf(c)] || '#fff'}">${c}</i>`).join('');
  }

  // ---- 每 400ms 同步（只在內容改變時才動 DOM） ----
  let lastLed = '';
  // ---- 走路途中只移動高亮，不重畫車站介紹；停下來後才換介紹（app.js 會呼叫 __walkSelect） ----
  let walkPending = null;
  window.__walkSelect = id => {
    walkPending = id;
    document.querySelectorAll('#tiles .station.selected').forEach(s => s.classList.remove('selected'));
    $('station-' + id)?.classList.add('selected');
  };
  function flushWalkSelect() {
    let moving = false;
    try { moving = busy; } catch (e) {}
    if (walkPending == null || moving) return;
    const id = walkPending; walkPending = null;
    // 走完最後一步時 app.js 已直接換過介紹；只有中途停下（還停在待更新的那站）才補換
    try { if (selected !== id && players[current]?.pos === id) selectStation(id); } catch (e) {}
  }

  // ---- 對話框裡的設施圖換成新版圖樣；商店／背包的道具加圖示 ----
  const FAC_SRC = [[/hotel-level-(\d)/, 'hotel'], [/shopping-center-level-(\d)/, 'shoppingCenter'], [/ai-park-construction/, 'aiParkBuild'], [/ai-park-level-(\d)/, 'aiPark'], [/hot-spring-level-(\d)/, 'hotSpring'], [/goddess-pool/, 'goddessPool']];
  const facCache = {};
  function facilityDataUri(type, level, color) {
    const key = type + level + color;
    if (facCache[key]) return facCache[key];
    const body = type === 'aiParkBuild' ? facilitySvg('aiPark', 1, color, true) : facilitySvg(type, level, color);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-74 -104 150 150"><style>text{font-family:Consolas,'Noto Sans TC',sans-serif}.tm-fac-sign{font-size:10px;font-weight:900;fill:#fff;letter-spacing:1px}</style><path d="M-70 4L0-24L70 4L0 32Z" fill="${mix(color, .72)}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M-70 4L0 32V44L-70 16ZM70 4L0 32V44L70 16Z" fill="${mix(color, .35)}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>${body}</svg>`;
    return (facCache[key] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
  }
  const ITEM_ICON = {
    // 遙控骰子：骰子＋天線＋訊號
    stepControl: `<rect x="10" y="16" width="26" height="26" rx="7" fill="#fff" stroke="#7fb4e8" stroke-width="3"/><circle cx="17" cy="23" r="2.6" fill="#f07796"/><circle cx="23" cy="29" r="2.6" fill="#f07796"/><circle cx="29" cy="35" r="2.6" fill="#f07796"/><path d="M32 16V7" stroke="#7fb4e8" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="6" r="3" fill="#ffd76a"/><path d="M37 4q4 3 0 7M40 1q7 6 0 13" fill="none" stroke="#7fb4e8" stroke-width="2.2" stroke-linecap="round"/>`,
    rentShield: `<path d="M24 6l15 5v11c0 10-7 16-15 20C16 38 9 32 9 22V11Z" fill="#9fe0cf" stroke="#45bfa7" stroke-width="3" stroke-linejoin="round"/><path d="M17 23l5 5 9-10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
    targetMoney: `<path d="M16 14h16l-3-6h-10Z" fill="#f4c96c" stroke="#d9a63e" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 16h20c6 6 8 26-10 26S8 22 14 16Z" fill="#ffd76a" stroke="#d9a63e" stroke-width="2.5"/><text x="24" y="35" text-anchor="middle" font-size="13" font-weight="900" fill="#a3741c">$</text>`,
    reverse: `<path d="M14 38V20a10 10 0 0 1 20 0v8" fill="none" stroke="#b49ad8" stroke-width="6" stroke-linecap="round"/><path d="M26 26l8 9 8-9Z" fill="#b49ad8" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>`,
    other: `<path d="M24 7l4.5 9.5 10.3 1.4-7.5 7 1.9 10.3L24 30.2l-9.2 5 1.9-10.3-7.5-7 10.3-1.4Z" fill="#ffd76a" stroke="#e5a93c" stroke-width="2" stroke-linejoin="round"/>`
  };
  const itemIcon = item => item?.image ? `<img src="${item.image}" alt="">` : `<svg viewBox="0 0 48 48">${ITEM_ICON[item?.kind] || ITEM_ICON.other}</svg>`;
  function decorateDialog() {
    const box = document.getElementById('overlay');
    if (!box || box.classList.contains('hidden')) return;
    let color = '#f07796';
    try { const o = ownerInfo(current); if (o) color = o.color; } catch (e) {}
    // 設施資料裡放的是「透明小圖＋#facility:名稱」標籤（見 commerce-data.js），這裡依標籤換成現場畫的設施
    box.querySelectorAll('img[src*="#facility:"]:not([data-tm])').forEach(img => {
      const src = img.getAttribute('src');
      for (const [re, type] of FAC_SRC) {
        const m = src.match(re);
        if (m) { img.dataset.tm = src; img.src = facilityDataUri(type, Number(m[1] || 1), color); break; }
      }
    });
    const items = [...(window.COMMERCE_DATA?.shopItems || []), ...(window.COMMERCE_DATA?.eventItems || [])];
    box.querySelectorAll('.commerce-list article:not([data-tm-icon])').forEach(a => {
      const name = a.querySelector('b')?.textContent?.trim();
      const id = a.querySelector('[data-item]')?.dataset.item;
      const item = items.find(i => i.id === id) || items.find(i => i.name === name);
      a.dataset.tmIcon = '1';
      if (a.querySelector('img')) return;
      const ic = document.createElement('i');
      ic.className = 'tm-item-icon tm-added';
      ic.innerHTML = itemIcon(item);
      a.prepend(ic);
    });
  }
  let dialogObs = null;
  function watchDialog() {
    const box = document.getElementById('overlay');
    if (!box || dialogObs) return;
    dialogObs = new MutationObserver(() => { if (pastel) decorateDialog(); });
    dialogObs.observe(box, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }

  // ---- 骰子：把遊戲寫進去的數字或 ⚀～⚅ 畫成真正的骰子點數 ----
  const PIPS = { 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]] };
  function diceFace(n) {
    const pips = PIPS[n].map(([x, y]) => n === 1 ? `<circle cx="${x}" cy="${y}" r="15" fill="#e8384f"/><circle cx="${x - 4}" cy="${y - 4}" r="4" fill="#fff" opacity=".55"/>` : `<circle cx="${x}" cy="${y}" r="9.5" fill="${n === 4 ? '#e8384f' : '#5b3f63'}"/><circle cx="${x - 2.5}" cy="${y - 2.5}" r="2.6" fill="#fff" opacity=".5"/>`).join('');
    return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${pips}</svg>`)}")`;
  }
  function ensureDice() {
    const d = document.getElementById('dice');
    if (!d) return;
    if (!document.getElementById('tmDiceStyle')) {
      const st = document.createElement('style');
      st.id = 'tmDiceStyle';
      st.className = 'tm-added';
      st.textContent = [1, 2, 3, 4, 5, 6].map(n => `.theme-pastel #dice[data-face="${n}"]{background-image:${diceFace(n)},linear-gradient(#fff,#fff4f7)}`).join('\n');
      document.head.append(st);
    }
    const read = () => {
      const t = (d.textContent || '').trim(), c = t.codePointAt(0);
      const n = c >= 0x2680 && c <= 0x2685 ? c - 0x267f : /^[1-6]$/.test(t) ? Number(t) : 0;
      if (n) d.dataset.face = n; else delete d.dataset.face;
    };
    read();
    if (!d.dataset.tmWatch) { d.dataset.tmWatch = '1'; new MutationObserver(read).observe(d, { childList: true, characterData: true, subtree: true }); }
  }

  function sync() {
    flushWalkSelect();
    ensureDice();
    if (!pastel) return;
    watchDialog();
    buildHeader();
    const status = document.getElementById('status')?.textContent?.trim() || '';
    const rawHint = document.getElementById('turnHint')?.textContent?.trim() || '';
    const hint = rawHint.includes('城市冒險') ? '' : rawHint;
    const who = document.getElementById('turnLabel')?.textContent?.trim() || '';
    const led = [who, status, hint].filter((v, i, a) => v && a.indexOf(v) === i).join('｜');
    if (led !== lastLed) { lastLed = led; const n = document.getElementById('tmLed'); if (n) { n.textContent = '▶ ' + led; n.style.animation = 'none'; void n.offsetWidth; n.style.animation = ''; } }
    const r = document.getElementById('round')?.textContent || '01', rb = document.getElementById('tmRound');
    if (rb && rb.textContent !== r) rb.textContent = r;
    syncPlayers();
    syncCodes();
    if (document.querySelector('#tiles .station:not([data-pastel])')) decorateAll();
    buildBackdrop();
    buildCasing();
    syncOwnership();
    // 地圖或路線標籤重畫過時，補回官方色
    const stale = [...document.querySelectorAll('#tracks [stroke], .route-tags span')].some(n => {
      const c = n.getAttribute('stroke') || hex(n.style.backgroundColor || '');
      return Object.values(ORIGINAL).some(o => o.toLowerCase() === String(c).toLowerCase());
    });
    if (stale) setLineColors(true);
  }

  // ---- 套用／移除 ----
  function apply() {
    document.body.classList.add('theme-pastel');
    setLineColors(true);
    lastLed = ''; lastCodes = ''; lastOwn = '';
    sync();
  }
  function remove() {
    document.body.classList.remove('theme-pastel');
    setLineColors(false);
    document.querySelectorAll('#tiles .station[data-pastel]').forEach(undecorateStation);
    document.querySelectorAll('.tm-added').forEach(n => n.remove());
    lastOwn = '';
    document.querySelectorAll('.players .balance small[data-orig]').forEach(s => { s.textContent = s.dataset.orig; delete s.dataset.orig; });
  }

  function addToggle() {
    const bar = document.querySelector('.header-actions');
    if (!bar || document.getElementById('themeToggle')) return;
    const b = document.createElement('button');
    b.id = 'themeToggle';
    b.type = 'button';
    b.title = '切換新舊畫面風格（不影響遊戲進度）';
    const label = () => { b.textContent = pastel ? '舊版畫面' : '新版畫面'; };
    label();
    b.onclick = () => { pastel = !pastel; localStorage.setItem(KEY, pastel ? 'pastel' : 'classic'); pastel ? apply() : remove(); label(); };
    bar.prepend(b);
  }

  // addToggle(); 右上角「舊版畫面」切換按鈕已移除
  function whenMapReady() {
    const tiles = document.getElementById('tiles');
    if (!tiles || !tiles.children.length) { setTimeout(whenMapReady, 120); return; }
    if (pastel) apply();
    // 新版外觀套好之後才拿掉載入遮罩，避免先閃到舊版畫面
    requestAnimationFrame(() => setTimeout(() => document.documentElement.classList.remove('booting'), 150));
    new MutationObserver(() => { if (pastel) decorateAll(); }).observe(tiles, { childList: true });
  }
  if (pastel) document.body.classList.add('theme-pastel');
  whenMapReady();
  setInterval(sync, 400);
  // 遊戲每次重畫地圖或資訊時，立刻補上新版外觀，不要等下一次輪詢（避免先閃一下舊畫面）
  let syncQueued = false;
  const syncSoon = () => { if (syncQueued) return; syncQueued = true; queueMicrotask(() => { syncQueued = false; try { sync(); } catch (e) {} }); };
  function wrapHooks() { ['draw', 'updateUI', 'dialog'].forEach(name => {
    const orig = window[name];
    if (typeof orig !== 'function' || orig.__tmWrapped) return;
    const wrapped = function (...args) { const r = orig.apply(this, args); syncSoon(); return r; };
    wrapped.__tmWrapped = true;
    window[name] = wrapped;
  }); }
  wrapHooks();
  window.addEventListener('load', wrapHooks);
  setInterval(wrapHooks, 1000);
})();