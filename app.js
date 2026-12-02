'use strict';
// Leonida Tracker — versão standalone (GitHub Pages).
// Locais e ícones: Open GTA 6 Map (fbritoferreira e colaboradores), CC BY 4.0.

var KEY = 'leonida-tracker-v3';
var CROP = { x: 185, y: 195, w: 440, h: 600 };
var MAPS = { exact: { ar: 3520 / 4800, bg: '#03588C', img: 'data/map.webp', maxZ: 30, flyZ: 9 }, fan: { ar: 1414 / 2000, bg: '#2AAFD3', img: 'data/map-ilustrado.webp', maxZ: 7, flyZ: 3.2 } };
function M() { return MAPS[S.map]; }

var GROUPS = [
  { id: 'cap', label: 'Antes de cada capítulo', color: '#FF9F45', icon: 'M5 21V4M5 4h11l-2 4 2 4H5' },
  { id: 'colec', label: 'Colecionáveis', color: '#FFD166', icon: 'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 8h6M9 12h6' },
  { id: 'ativ', label: 'Atividades', color: '#3DD6C6', icon: 'M13 2L4 14h7l-1 8 9-12h-7z' },
  { id: 'crime', label: 'Crimes', color: '#FF6B6B', icon: 'M12 3a8 8 0 0 0-8 8v3l2 2v4h12v-4l2-2v-3a8 8 0 0 0-8-8zM9 12h.01M15 12h.01M10 20v-2M14 20v-2' },
  { id: 'meus', label: 'Meus locais', color: '#FF5C93', icon: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z' }
];
var KINDS = [
  ['card','colec','Cartas colecionáveis','#ffd166'],['wyman','colec','Carros do Wyman (Ultimate Edition)','#9ad1ff'],['package','colec','Pacotes escondidos','#ffb703'],['flamingo','colec','Flamingos de cocaína','#ff6fae'],
  ['meteorite','colec','Meteoritos','#d65cd0'],['waink','colec','Scans WAiNK','#7ae582'],['magazine','colec','Revistas, livros e HQs','#c77dff'],
  ['treasure','colec','Tesouros','#e0a100'],['underwater','colec','Descobertas submarinas','#2a9df4'],['streetart','colec','Arte de rua Ahol','#06d6a0'],
  ['vehicle','colec','Veículos especiais','#f72585'],['kenton','colec','Conjuntos Kenton','#f4a261'],['playlist','colec','Playlists únicas','#e76f51'],
  ['bottle','colec','Mensagens na garrafa','#48cae4'],['bookswap','colec','Troca de livros','#9d4edd'],['mural','colec','Murais 1010','#ff5d8f'],
  ['stunt','ativ','Stunts e saltos','#ef476f'],['race','ativ','Corridas','#06d6a0'],['hoop','ativ','Cestas de basquete','#fb8500'],
  ['bridge','ativ','Passar sob a ponte','#4361ee'],['knife','ativ','Voos rasantes','#4895ef'],['basejump','ativ','BASE jump e paraquedas','#3a86ff'],
  ['drone','ativ','Contra-relógio de drone','#90e0ef'],['fishing','ativ','Pesca','#00b4d8'],['hunting','ativ','Caça','#6a994e'],
  ['range','ativ','Estandes de tiro','#adb5bd'],['arcade','ativ','Fliperama, sinuca e minigolfe','#b8c0ff'],['meditation','ativ','Meditação','#4cc9f0'],
  ['bret','ativ','Alvos do Bret','#a3b18a'],['event','ativ','Eventos aleatórios','#ff006e'],
  ['codes','crime','Senhas conhecidas (cofres e portas)','#ffe08a'],['safe','crime','Cofres','#c9a227'],['bank','crime','Bancos e cofres-fortes','#e9c46a'],['store','crime','Lojas pra assaltar','#8ecae6'],
  ['smash','crime','Smash ’n’ Grab','#f77f00'],['gang','crime','Operações de gangue','#e04848'],['towatm','crime','Caixas eletrônicos rebocáveis','#2ec4b6'],
  ['fence','crime','Receptadores e Pay n Spray','#9a8c98'],['weapon','crime','Armas no mapa','#8d99ae'],['payday','crime','Empréstimos','#bc6c25'],
  ['perdivel','cap','Itens perdíveis','#ff9f45'],
  ['mine','meus','Meus locais','#ff5c93']
];
var PIN = { wyman: 'vehicle-request', card: 'collectible-card', package: 'hidden-package', meteorite: 'meteorite', waink: 'waink-curiosity', magazine: 'magazine', treasure: 'treasure', streetart: 'ahol-street-art', vehicle: 'standout-vehicle', playlist: 'playlist', bottle: 'message-bottle', bookswap: 'book-swap', mural: 'mural', stunt: 'stunt-jump', race: 'race', hoop: 'basketball', bridge: 'under-the-bridge', knife: 'knife-flight', basejump: 'base-jump', drone: 'drone-race', fishing: 'fishing', hunting: 'hunting', range: 'shooting-range', arcade: 'arcade', event: 'random-event', safe: 'safe', bank: 'bank', store: 'convenience-store', smash: 'smash-n-grab', gang: 'gang-operation', towatm: 'towable-atm', fence: 'fence', weapon: 'weapon-spawn', payday: 'payday-loan' };
var TILES = {"2":"3_10,3_11,3_5,3_6,3_7,3_8,4_10,4_11,4_4,4_5,4_6,4_7,4_8,4_9,5_10,5_11,5_3,5_4,5_5,5_6,5_7,5_8,5_9,6_10,6_11,6_3,6_4,6_5,6_6,6_7,6_8,6_9,7_10,7_11,7_3,7_4,7_5,7_6,7_7,7_8,7_9,8_4,8_5,8_6,8_7,8_8,8_9,9_6,9_7,9_8","3":"10_10,10_11,10_12,10_13,10_14,10_15,10_16,10_17,10_18,10_19,10_20,10_21,10_22,10_23,10_6,10_7,10_8,10_9,11_10,11_11,11_12,11_13,11_14,11_15,11_16,11_17,11_18,11_19,11_20,11_21,11_22,11_23,11_6,11_7,11_8,11_9,12_10,12_11,12_12,12_13,12_14,12_15,12_16,12_17,12_18,12_19,12_20,12_21,12_22,12_23,12_6,12_7,12_8,12_9,13_10,13_11,13_12,13_13,13_14,13_15,13_16,13_17,13_18,13_19,13_20,13_21,13_22,13_23,13_6,13_7,13_8,13_9,14_10,14_11,14_12,14_13,14_14,14_15,14_16,14_17,14_18,14_19,14_20,14_21,14_22,14_6,14_7,14_8,14_9,15_10,15_11,15_12,15_13,15_14,15_15,15_16,15_17,15_18,15_19,15_20,15_7,15_8,15_9,16_10,16_11,16_12,16_13,16_14,16_15,16_16,16_17,16_18,16_9,17_12,17_13,17_14,17_15,17_16,17_17,17_18,18_13,18_14,18_15,18_16,18_17,6_11,6_12,6_13,6_14,7_10,7_11,7_12,7_13,7_14,7_15,7_16,7_21,7_22,8_10,8_11,8_12,8_13,8_14,8_15,8_16,8_19,8_20,8_21,8_22,8_23,9_10,9_11,9_12,9_13,9_14,9_15,9_16,9_17,9_18,9_19,9_20,9_21,9_22,9_23,9_8,9_9"};
var TILESET = {};
Object.keys(TILES).forEach(function (f) { TILES[f].split(',').forEach(function (k) { TILESET[f + '_' + k] = 1; }); });

// ---------- state ----------
var S = { done: {}, custom: [], shown: {}, openTop: null, openCard: null, sel: null, focus: null, q: '', hideDone: false, addMode: false, pending: null, sheet: false, map: 'fan' };
var V = { z: 1, tx: 0, ty: 0 };
var CHAPTERS = [], rows = [], items = [], byId = {}, sets = [], setById = {};

var $ = function (id) { return document.getElementById(id); };
var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

function load() { try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) { S.done = s.done || {}; S.custom = s.custom || []; } } catch (e) {} }
function save() { try { localStorage.setItem(KEY, JSON.stringify({ done: S.done, custom: S.custom })); } catch (e) {} }

function build() {
  sets = []; setById = {};
  KINDS.forEach(function (k) {
    if (k[0] === 'card') {
      var types = {};
      rows.forEach(function (r) { if (r[1] === 'card') types[r[5] || 'Collectible card'] = 1; });
      Object.keys(types).sort().forEach(function (t) {
        var s = { id: 'card:' + t, kind: 'card', g: 'colec', label: t === 'Collectible card' ? 'Outras cartas' : t.replace(/ card$/, ''), color: k[3] };
        sets.push(s); setById[s.id] = s;
      });
    } else { var s2 = { id: k[0], kind: k[0], g: k[1], label: k[2], color: k[3] }; sets.push(s2); setById[s2.id] = s2; }
  });
  items = rows.map(function (r) {
    return { id: r[0], kind: r[1], ex: r[2], ey: r[3], fx: r[8], fy: r[9], n: r[4], a: r[6] || 'Leonida', d: r[7] || '', code: r[10] || '', s: r[1] === 'card' ? 'card:' + (r[5] || 'Collectible card') : r[1] };
  }).filter(function (i) { return setById[i.s]; });
  CHAPTERS.forEach(function (c) { c.items.forEach(function (m) {
    if (m.fx != null) items.push({ id: m.id, kind: 'perdivel', ex: m.ex, ey: m.ey, fx: m.fx, fy: m.fy, n: m.t, a: c.title.split(' · ')[0] + (m.a ? ' · ' + m.a : ''), d: c.why, s: 'perdivel' });
  }); });
  S.custom.filter(function (c) { return (c.m || 'exact') === S.map; }).forEach(function (c) {
    items.push({ id: c.id, kind: 'mine', ex: c.x, ey: c.y, fx: c.x, fy: c.y, n: c.n, a: 'Local pessoal', d: c.d || '', s: 'mine', custom: true });
  });
  byId = {}; items.forEach(function (i) { byId[i.id] = i; });
}

// ---------- view ----------
var vp = $('vp'), layer = $('layer');
function vh() { return vp.clientHeight; }
function P(i) { return S.map === 'fan' ? { x: i.fx, y: i.fy } : { x: i.ex, y: i.ey }; }
function setMap(m) {
  if (m === S.map) return;
  S.map = m; V = { z: 1, tx: 0, ty: 0 }; S.pending = null;
  $('base').src = M().img; layer.style.aspectRatio = String(M().ar); vp.style.background = M().bg;
  build(); if (S.sel && !byId[S.sel]) S.sel = null; applyView(); render();
}
function applyView() {
  var inv = (1 / V.z) * (V.z >= 2.5 ? 1 : (V.z >= 1.5 ? 0.72 : 0.55));
  layer.style.transform = 'translate(-50%,0) translate(' + V.tx + 'px,' + V.ty + 'px) scale(' + V.z + ')';
  layer.style.setProperty('--inv', inv);
  scheduleTiles();
}
function zoomAt(f, cx, cy) {
  var z = Math.min(M().maxZ, Math.max(0.8, V.z * f)), k = z / V.z;
  // keep point (cx,cy) in viewport fixed; layer centre is at (vw/2+tx, vh/2+ty)
  var ox = vp.clientWidth / 2 + V.tx, oy = vh() / 2 + V.ty;
  if (cx == null) { cx = vp.clientWidth / 2; cy = vh() / 2; }
  V.tx += (cx - ox) * (1 - k); V.ty += (cy - oy) * (1 - k); V.z = z;
  applyView();
}
function fly(i, keepSheet) {
  var H = vh(), lw = H * M().ar, z = Math.min(M().maxZ, Math.max(M().flyZ, V.z)), p = P(i);
  V.z = z; V.tx = -((p.x - 50) / 100) * lw * z; V.ty = -((p.y - 50) / 100) * H * z;
  if (!S.shown[i.s] && !(S.shown.codes && i.code)) S.shown[i.s] = true;
  S.sel = i.id; S.pending = null; if (!keepSheet) S.sheet = false;
  applyView(); render();
}

var tileRaf = 0;
function scheduleTiles() { if (!tileRaf) tileRaf = requestAnimationFrame(function () { tileRaf = 0; renderTiles(); }); }
var tileEls = {};
function renderTiles() {
  var H = vh(), W = vp.clientWidth, ppu = H * V.z / CROP.h;
  var lvl = S.map !== 'exact' ? 0 : (ppu > 18 ? 3 : (ppu > 9 ? 2 : 0)), want = {};
  if (lvl) {
    var size = lvl === 3 ? 32 : 64, lw = H * M().ar * V.z, lh = H * V.z;
    var lx = W / 2 + V.tx - lw / 2, ly = H / 2 + V.ty - lh / 2;
    var u0 = CROP.x - lx / lw * CROP.w, u1 = CROP.x + (W - lx) / lw * CROP.w;
    var v0 = CROP.y - ly / lh * CROP.h, v1 = CROP.y + (H - ly) / lh * CROP.h;
    for (var ty = Math.floor(v0 / size); ty <= Math.floor(v1 / size); ty++)
      for (var tx = Math.floor(u0 / size); tx <= Math.floor(u1 / size); tx++) {
        var k = lvl + '_' + tx + '_' + ty; if (TILESET[k]) want[k] = [tx, ty, size];
      }
  }
  var box = $('tiles');
  Object.keys(tileEls).forEach(function (k) { if (!want[k]) { box.removeChild(tileEls[k]); delete tileEls[k]; } });
  Object.keys(want).forEach(function (k) {
    if (tileEls[k]) return;
    var t = want[k], im = document.createElement('img');
    im.src = 'tiles/t' + k + '.webp'; im.alt = ''; im.draggable = false; im.decoding = 'async';
    im.style.left = ((t[0] * t[2] - CROP.x) / CROP.w * 100) + '%';
    im.style.top = ((t[1] * t[2] - CROP.y) / CROP.h * 100) + '%';
    im.style.width = (t[2] / CROP.w * 100 + 0.03) + '%';
    im.style.height = (t[2] / CROP.h * 100 + 0.03) + '%';
    box.appendChild(im); tileEls[k] = im;
  });
}

// ---------- render ----------
var SVG_CHEV = '<svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9AA4B2" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
function swatch(color, on, sq) { return '<span class="sw' + (sq ? ' sq' : '') + '" style="' + (on ? 'background:' + color : 'border:2px solid ' + color + ';opacity:.6') + '"></span>'; }
function itemRow(i) {
  var on = !!S.done[i.id];
  return '<div class="it' + (S.sel === i.id ? ' sel' : '') + '"><input type="checkbox" data-act="chk" data-id="' + esc(i.id) + '"' + (on ? ' checked' : '') + ' aria-label="Coletado: ' + esc(i.n) + '">' +
    '<button data-act="fly" data-id="' + esc(i.id) + '"><span class="n' + (on ? ' done' : '') + '">' + esc(i.n) + '</span><span class="a">' + esc(i.a) + '</span>' + (i.code ? '<span class="a" style="color:#FFE08A">Senha: ' + esc(i.code) + '</span>' : '') + '</button></div>';
}
function stats() {
  var st = {};
  items.forEach(function (i) {
    var x = st[i.s] || (st[i.s] = { n: 0, d: 0, list: [] }); x.n++; if (S.done[i.id]) x.d++; x.list.push(i);
    if (i.code) { var c = st.codes || (st.codes = { n: 0, d: 0, list: [] }); c.n++; if (S.done[i.id]) c.d++; c.list.push(i); }
  });
  return st;
}
function renderList() {
  var st = stats(), q = S.q.trim().toLowerCase(), h = '';
  if (q) {
    var m = items.filter(function (i) { return (i.n + ' ' + i.a + ' ' + setById[i.s].label + (i.code ? ' senha ' + i.code : '')).toLowerCase().indexOf(q) >= 0; });
    h += '<p class="muted" style="padding:10px 16px 4px;margin:0;font-size:12px">' + (m.length > 80 ? m.length + ' resultados · mostrando 80' : m.length + ' resultado(s)') + '</p>';
    m.slice(0, 80).forEach(function (i) { h += itemRow(i).replace('<span class="a">' + esc(i.a), '<span class="a">' + esc(setById[i.s].label + ' · ' + i.a)); });
  } else {
    GROUPS.forEach(function (g) {
      if (S.focus && S.focus !== g.id) return;
      if (g.id === 'cap') { h += renderCaps(g); return; }
      var gs = sets.filter(function (s) { return s.g === g.id; }), n = 0, d = 0, any = false;
      gs.forEach(function (s) { var x = st[s.id]; if (x) { n += x.n; d += x.d; } if (S.shown[s.id]) any = true; });
      h += '<section><div class="grp-h"><h2 style="color:' + g.color + '">' + g.label + '</h2><span class="cnt">' + d + '/' + n + '</span>' +
        '<button class="eye" data-act="geye" data-id="' + g.id + '" aria-label="' + (any ? 'Esconder grupo do mapa' : 'Mostrar grupo no mapa') + '" style="color:' + (any ? '#E8ECF2' : '#5C6675') + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>' + (any ? '' : '<path d="M4 4l16 16"/>') + '</svg></button></div>';
      if (g.id === 'colec') {
        var cs = gs.filter(function (s) { return s.kind === 'card'; }), cn = 0, cd = 0, con = false;
        cs.forEach(function (s) { var x = st[s.id]; if (x) { cn += x.n; cd += x.d; } if (S.shown[s.id]) con = true; });
        var copen = S.openTop === 'cards';
        h += '<div class="row' + (copen ? ' open' : '') + '"><button class="sw-btn" data-act="ceye" aria-label="Mostrar ou esconder cartas">' + swatch('#ffd166', con, true) + '</button>' +
          '<button class="lbl" data-act="open" data-id="cards" aria-expanded="' + copen + '"><span class="t">Cartas colecionáveis</span><span class="cnt">' + cd + '/' + cn + '</span>' + SVG_CHEV + '</button></div>';
        if (copen) {
          h += '<div class="sub" style="border-left:3px solid #ffd166">';
          cs.forEach(function (s) {
            var x = st[s.id] || { n: 0, d: 0, list: [] }, op = S.openCard === s.id, on = !!S.shown[s.id];
            h += '<div class="row child' + (op ? ' open' : '') + '"><button class="sw-btn" data-act="eye" data-id="' + esc(s.id) + '" aria-label="Mostrar ou esconder ' + esc(s.label) + '">' + swatch(s.color, on, true) + '</button>' +
              '<button class="lbl' + (on || op ? '' : ' dim') + '" data-act="openc" data-id="' + esc(s.id) + '" aria-expanded="' + op + '"><span class="t">' + esc(s.label) + '</span><span class="cnt">' + x.d + '/' + x.n + '</span>' + SVG_CHEV + '</button></div>';
            if (op) h += '<div class="items">' + x.list.map(itemRow).join('') + '</div>';
          });
          h += '</div>';
        }
      }
      gs.forEach(function (s) {
        if (s.kind === 'card') return;
        var x = st[s.id] || { n: 0, d: 0, list: [] }, op = S.openTop === s.id, on = !!S.shown[s.id];
        h += '<div class="row' + (op ? ' open' : '') + '"><button class="sw-btn" data-act="eye" data-id="' + s.id + '" aria-label="Mostrar ou esconder ' + esc(s.label) + '">' + swatch(s.color, on, false) + '</button>' +
          '<button class="lbl' + (on || op ? '' : ' dim') + '" data-act="open" data-id="' + s.id + '" aria-expanded="' + op + '"><span class="t">' + esc(s.label) + '</span><span class="cnt">' + x.d + '/' + x.n + '</span>' + SVG_CHEV + '</button></div>';
        if (op) h += '<div class="items" style="border-left:3px solid ' + s.color + '">' + (x.n ? x.list.map(itemRow).join('') : '<p class="muted" style="margin:8px 16px 8px 28px;font-size:13px">Nenhum ponto ainda. Use “+ Local pessoal”.</p>') + '</div>';
      });
      h += '</section>';
    });
  }
  h += '<p class="credit">Locais e ícones: <a href="https://github.com/fbritoferreira/gta6" target="_blank" rel="noopener">Open GTA 6 Map</a> (fbritoferreira e colaboradores), <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>; desenhos dos ícones da <a href="https://lucide.dev" target="_blank" rel="noopener">Lucide</a> (ISC). Mapa ilustrado de autoria desconhecida. Adaptado: posições ajustadas pro mapa ilustrado (aproximadas), categorias traduzidas, descrições encurtadas. Dados da comunidade, podem ter erros. Projeto de fã, sem ligação com a Rockstar Games.</p>';
  var list = $('list'), top = list.scrollTop; list.innerHTML = h; list.scrollTop = top;
}
function renderCaps(g) {
  var all = 0, dn = 0;
  CHAPTERS.forEach(function (c) { c.items.forEach(function (m) { all++; if (S.done[m.id]) dn++; }); });
  var h = '<section><div class="grp-h"><h2 style="color:' + g.color + '">' + g.label + '</h2><span class="cnt">' + dn + '/' + all + '</span></div>' +
    '<p class="muted" style="margin:0 16px 8px;font-size:12px;line-height:1.5">O que dá pra perder se avançar a história. Faça antes da missão indicada.</p>';
  CHAPTERS.forEach(function (c) {
    var id = 'cap' + c.ch, op = S.openTop === id, d = c.items.filter(function (m) { return S.done[m.id]; }).length;
    h += '<div class="row' + (op ? ' open' : '') + '"><span class="sw-btn"><span class="sw" style="background:' + g.color + '"></span></span>' +
      '<button class="lbl" data-act="open" data-id="' + id + '" aria-expanded="' + op + '"><span class="t">' + esc(c.title) + '</span><span class="cnt">' + d + '/' + c.items.length + '</span>' + SVG_CHEV + '</button></div>';
    if (!op) return;
    h += '<div class="items" style="border-left:3px solid ' + g.color + '"><p class="muted" style="margin:6px 14px 6px 28px;font-size:12px">' + esc(c.why) + '</p>';
    c.items.forEach(function (m) {
      var on = !!S.done[m.id], tag = m.src === 'guias' ? ' · segundo guias da comunidade' : '';
      var inner = '<span class="n' + (on ? ' done' : '') + '" style="white-space:normal">' + esc(m.t) + '</span><span class="a">' + (m.fx != null ? 'Ver no mapa' : 'Sem local no mapa') + tag + '</span>';
      h += '<div class="it"><input type="checkbox" data-act="chk" data-id="' + m.id + '"' + (on ? ' checked' : '') + ' aria-label="Feito: ' + esc(m.t) + '">' +
        (m.fx != null ? '<button data-act="fly" data-id="' + m.id + '" style="padding:6px 0">' + inner + '</button>' : '<div style="flex:1;min-width:0;padding:6px 0">' + inner + '</div>') + '</div>';
    });
    h += '</div>';
  });
  return h + '</section>';
}
function renderRail() {
  var h = '<button data-f="" class="' + (!S.focus ? 'on' : '') + '" style="' + (!S.focus ? 'background:#E8ECF2' : '') + '" aria-label="Todos" title="Todos"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg></button>';
  GROUPS.forEach(function (g) {
    var on = S.focus === g.id;
    h += '<button data-f="' + g.id + '" class="' + (on ? 'on' : '') + '" style="' + (on ? 'background:' + g.color : '') + '" aria-label="' + g.label + '" title="' + g.label + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + g.icon + '"/></svg></button>';
  });
  $('rail').innerHTML = h;
}
function renderMarkers() {
  var h = '', count = 0;
  items.forEach(function (i) {
    var vis = ((S.shown[i.s] || (S.shown.codes && i.code)) && (!S.hideDone || !S.done[i.id]) && (!S.focus || setById[i.s].g === S.focus)) || i.id === S.sel;
    if (!vis) return; count++;
    var slug = PIN[i.kind], sel = S.sel === i.id, cls = 'mk' + (S.done[i.id] ? ' done' : '') + (sel ? ' sel' : '');
    var pp = P(i), pos = 'left:' + pp.x + '%;top:' + pp.y + '%;';
    if (slug) {
      var w = sel ? 36 : 26;
      h += '<button class="' + cls + '" data-id="' + esc(i.id) + '" title="' + esc(i.n) + '" aria-label="' + esc(i.n) + '" style="' + pos + 'width:' + w + 'px;height:' + Math.round(w * 64 / 56) + 'px"><img src="pins/' + slug + '.webp" alt=""></button>';
    } else {
      var c = setById[i.s].color, d = sel ? 20 : 14;
      h += '<button class="' + cls + ' dot" data-id="' + esc(i.id) + '" title="' + esc(i.n) + '" aria-label="' + esc(i.n) + '" style="' + pos + 'width:' + d + 'px;height:' + d + 'px;background:' + c + '"></button>';
    }
  });
  $('markers').innerHTML = h;
  $('pins').textContent = count + ' no mapa';
}
function renderCard() {
  var card = $('card'), p = S.pending;
  if (p) {
    card.hidden = false;
    card.innerHTML = '<div style="font-family:Oswald,sans-serif;font-size:17px;font-weight:600;text-transform:uppercase">Novo local pessoal</div>' +
      '<label>Nome<input id="nName" placeholder="Ex.: Esconderijo do carro"></label><label>Anotação (opcional)<input id="nNote" placeholder="Ex.: atrás do posto"></label>' +
      '<div class="acts"><button class="main" data-c="save">Salvar</button><button class="sec" data-c="cancel">Cancelar</button></div>';
    return;
  }
  var i = byId[S.sel];
  if (!i) { card.hidden = true; card.innerHTML = ''; return; }
  var s = setById[i.s], on = !!S.done[i.id];
  card.hidden = false;
  card.innerHTML = '<div style="display:flex;align-items:flex-start;gap:8px"><div style="flex:1;min-width:0"><span class="tag" style="background:' + s.color + '">' + esc(s.label) + '</span><h3>' + esc(i.n) + '</h3><div class="area">' + esc(i.a) + '</div></div>' +
    '<button class="x" data-c="close" aria-label="Fechar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9AA4B2" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
    (i.code ? '<div style="background:#2A2410;border:1px solid #6B5A1E;border-radius:10px;padding:10px 12px"><div style="font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#E9C46A">Senha</div><div style="font-family:Oswald,sans-serif;font-size:24px;font-weight:600;letter-spacing:.08em;color:#FFE08A">' + esc(i.code) + '</div></div>' : '') +
    (i.d ? '<p>' + esc(i.d) + '</p>' : '') +
    '<div class="acts"><button class="main' + (on ? ' on' : '') + '" data-c="toggle">' + (on ? 'Coletado ✓' : 'Marcar coletado') + '</button><button class="sec" data-c="next">Próximo perto →</button></div>' +
    (i.custom ? '<button class="del" data-c="remove">Remover local pessoal</button>' : '');
}
function renderHead() {
  var tr = items.filter(function (i) { return i.kind !== 'perdivel'; }), t = tr.length, d = 0; tr.forEach(function (i) { if (S.done[i.id]) d++; });
  var pct = t ? Math.round(d / t * 100) : 0;
  $('totalBar').style.width = pct + '%'; $('totalTxt').textContent = d + '/' + t + ' · ' + pct + '%';
  $('hideDone').classList.toggle('on', S.hideDone);
  $('addBtn').textContent = S.addMode ? 'Cancelar' : '+ Local pessoal';
  $('addBtn').className = 'btn ' + (S.addMode ? 'gold' : 'pink');
  $('addHint').hidden = !S.addMode; vp.classList.toggle('adding', S.addMode);
  $('side').classList.toggle('open', S.sheet);
  var pe = $('pending');
  if (S.pending) { pe.hidden = false; pe.style.left = S.pending.x + '%'; pe.style.top = S.pending.y + '%'; } else pe.hidden = true;
}
function render() { renderHead(); renderRail(); renderList(); renderMarkers(); renderCard(); }

// ---------- actions ----------
function toggleDone(id) { if (S.done[id]) delete S.done[id]; else S.done[id] = true; save(); render(); }
function only(ids) { var sh = {}; ids.forEach(function (id) { sh[id] = true; }); if (S.shown.mine) sh.mine = true; S.shown = sh; }
function nearest(i) {
  var best = null, bd = 1e9;
  items.forEach(function (o) {
    if (o.s !== i.s || o.id === i.id || S.done[o.id]) return;
    var a = P(i), b = P(o), dx = (b.x - a.x) * M().ar, dy = b.y - a.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = o; }
  });
  return best;
}

$('list').addEventListener('click', function (e) {
  var b = e.target.closest('[data-act]'); if (!b || b.dataset.act === 'chk') return;
  var id = b.dataset.id, act = b.dataset.act, cards = sets.filter(function (s) { return s.kind === 'card'; }).map(function (s) { return s.id; });
  if (act === 'fly') { var it = byId[id]; if (it) fly(it); return; }
  if (act === 'open') {
    if (S.openTop === id) S.openTop = null;
    else { S.openTop = id; S.openCard = null; only(id === 'cards' ? cards : (/^cap\d/.test(id) ? ['perdivel'] : [id])); }
  } else if (act === 'openc') {
    if (S.openCard === id) S.openCard = null; else { S.openCard = id; only([id]); }
  } else if (act === 'eye') { S.shown[id] = !S.shown[id]; }
  else if (act === 'ceye') { var any = cards.some(function (c) { return S.shown[c]; }); cards.forEach(function (c) { S.shown[c] = !any; }); }
  else if (act === 'geye') {
    var gs = sets.filter(function (s) { return s.g === id; }), an = gs.some(function (s) { return S.shown[s.id]; });
    gs.forEach(function (s) { S.shown[s.id] = !an; });
  }
  render();
});
$('list').addEventListener('change', function (e) { var b = e.target; if (b.dataset && b.dataset.act === 'chk') toggleDone(b.dataset.id); });
$('rail').addEventListener('click', function (e) { var b = e.target.closest('[data-f]'); if (!b) return; var f = b.dataset.f || null; S.focus = S.focus === f ? null : f; S.q = ''; $('q').value = ''; render(); });
$('q').addEventListener('input', function (e) { S.q = e.target.value; renderList(); });
$('q').addEventListener('focus', function () { if (!S.sheet) { S.sheet = true; renderHead(); } });
$('grip').addEventListener('click', function () { S.sheet = !S.sheet; renderHead(); });
$('hideDone').addEventListener('click', function () { S.hideDone = !S.hideDone; render(); });
$('clearMap').addEventListener('click', function () { S.shown = {}; S.sel = null; S.openTop = null; S.openCard = null; render(); });
$('addBtn').addEventListener('click', function () { S.addMode = !S.addMode; S.pending = null; S.sel = null; S.sheet = false; render(); });
$('resetBtn').addEventListener('click', function () { V = { z: 1, tx: 0, ty: 0 }; S.sel = null; applyView(); render(); });
$('zin').addEventListener('click', function () { zoomAt(1.5); });
$('zout').addEventListener('click', function () { zoomAt(1 / 1.5); });
$('markers').addEventListener('click', function (e) {
  var b = e.target.closest('.mk'); if (!b) return; e.stopPropagation();
  if (moved) return; S.sel = b.dataset.id; S.pending = null; renderMarkers(); renderCard(); renderList();
});
$('card').addEventListener('click', function (e) {
  var b = e.target.closest('[data-c]'); if (!b) return; var c = b.dataset.c, i = byId[S.sel];
  if (c === 'close') { S.sel = null; render(); }
  else if (c === 'toggle' && i) toggleDone(i.id);
  else if (c === 'exact' && i) { var keep = i; setMap('exact'); fly(byId[keep.id] || keep, true); }
  else if (c === 'next' && i) { var o = nearest(i); if (o) fly(o, true); }
  else if (c === 'remove' && i) { S.custom = S.custom.filter(function (x) { return x.id !== i.id; }); S.sel = null; save(); build(); render(); }
  else if (c === 'cancel') { S.pending = null; render(); }
  else if (c === 'save' && S.pending) {
    var cu = { id: 'u' + Date.now(), m: S.map, n: ($('nName').value || '').trim() || 'Local sem nome', d: ($('nNote').value || '').trim(), x: S.pending.x, y: S.pending.y };
    S.custom.push(cu); S.pending = null; S.addMode = false; S.shown.mine = true; S.sel = cu.id; save(); build(); render();
  }
});

// ---------- pan / pinch / wheel ----------
var ptrs = {}, start = null, moved = false;
vp.addEventListener('wheel', function (e) { e.preventDefault(); var r = vp.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
vp.addEventListener('pointerdown', function (e) {
  if (e.button > 0) return;
  ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
  var ids = Object.keys(ptrs);
  if (ids.length === 1) { moved = false; start = { x: e.clientX, y: e.clientY, tx: V.tx, ty: V.ty }; }
  else if (ids.length === 2) { var a = ptrs[ids[0]], b = ptrs[ids[1]]; start = { pinch: Math.hypot(a.x - b.x, a.y - b.y), z: V.z, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; moved = true; }
});
vp.addEventListener('pointermove', function (e) {
  if (!ptrs[e.pointerId] || !start) return;
  ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
  var ids = Object.keys(ptrs);
  if (ids.length === 2 && start.pinch) {
    var a = ptrs[ids[0]], b = ptrs[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y), r = vp.getBoundingClientRect();
    zoomAt((start.z * d / start.pinch) / V.z, start.mx - r.left, start.my - r.top);
  } else if (ids.length === 1 && !start.pinch) {
    var dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!moved && Math.abs(dx) + Math.abs(dy) < 6) return;
    if (!moved) { moved = true; try { vp.setPointerCapture(e.pointerId); } catch (er) {} }
    V.tx = start.tx + dx; V.ty = start.ty + dy; applyView();
  }
});
function endPtr(e) {
  delete ptrs[e.pointerId];
  var ids = Object.keys(ptrs);
  if (ids.length === 1) { var p = ptrs[ids[0]]; start = { x: p.x, y: p.y, tx: V.tx, ty: V.ty }; }
  else if (!ids.length) { start = null; setTimeout(function () { moved = false; }, 0); }
}
vp.addEventListener('pointerup', endPtr); vp.addEventListener('pointercancel', endPtr);
vp.addEventListener('click', function (e) {
  if (moved || e.target.closest('.mk')) return;
  if (!S.addMode) { if (S.sel) { S.sel = null; render(); } return; }
  var r = layer.getBoundingClientRect();
  S.pending = { x: Math.round((e.clientX - r.left) / r.width * 10000) / 100, y: Math.round((e.clientY - r.top) / r.height * 10000) / 100 };
  render();
});
window.addEventListener('resize', scheduleTiles);

// ---------- boot ----------
load();
Promise.all([fetch('data/locations.json').then(function (r) { return r.json(); }), fetch('data/missables.json').then(function (r) { return r.json(); }).catch(function () { return []; })]).then(function (res) {
  rows = res[0]; CHAPTERS = res[1]; build();
  S.shown.mine = true;
  applyView(); render();
}).catch(function () { $('list').innerHTML = '<p class="pad muted">Não consegui carregar os locais. Recarregue a página.</p>'; });
applyView();

if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
