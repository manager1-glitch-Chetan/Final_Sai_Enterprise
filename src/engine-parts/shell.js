/* ===================== shell: login, navigation, routing, dashboard ===================== */
const NAV = [
  { k: 'dashboard', label: 'Dashboard', icon: 'dashboard', path: '/dashboard', mod: 'dashboard' },
  { k: 'purchase', label: 'Purchase', icon: 'cart', items: [['Purchase Dashboard', '/purchase', 'pdash'], ['Purchase Orders', '/purchase/orders', 'po'], ['Material Receiving', '/purchase/receiving', 'receiving'], ['Purchase Returns', '/purchase/returns', 'preturn']] },
  { k: 'sales', label: 'Sales', icon: 'truck', items: [['Sales Dashboard', '/sales', 'sdash'], ['Sales Orders', '/sales/orders', 'so'], ['Dispatch', '/sales/dispatch', 'dispatch'], ['Sales Returns', '/sales/returns', 'sreturn']] },
  { k: 'production', label: 'Production', icon: 'factory', items: [['Daily Production Entry', '/production', 'production']] },
  { k: 'inventory', label: 'Inventory', icon: 'box', items: [['Stock Dashboard', '/inventory', 'invdash'], ['Stock Ledger', '/inventory/ledger', 'ledger'], ['Transactions', '/inventory/transactions', 'invtxn']] },
  { k: 'cash', label: 'Petty Cash', icon: 'wallet', items: [['Cash Dashboard', '/cash', 'cashdash'], ['Cash Entries', '/cash/entries', 'cashentry']] },
  { k: 'maintenance', label: 'Maintenance', icon: 'wrench', items: [['Maintenance Dashboard', '/maintenance', 'mdash'], ['Machines and Repairs', '/maintenance/machines', 'machines']] },
  { k: 'masters', label: 'Masters', icon: 'list', path: '/masters', mod: 'masters' },
  { k: 'settings', label: 'Settings', icon: 'settings', path: '/settings', mod: 'settings' }
];
ICONS.list = '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>';
const PAGES = {}, DETAIL = {}, NAVOPEN = {}, AFTER = {};
let route = '/dashboard', lastRoute = '', _hashSet = '';
/* option helpers — every dropdown in the app comes from a master */
const optM = col => DB[col].filter(x => x.active !== false).map(x => ({ v: x.id, l: x.name }));
const optItems = f => DB.items.filter(i => i.active !== false && (!f || f(i))).map(i => ({ v: i.id, l: i.code + ' · ' + i.name }));
const optWh = () => DB.warehouses.filter(w => w.active !== false).map(w => ({ v: w.id, l: w.name }));
const optVendors = () => DB.vendors.filter(v => v.active !== false).map(v => ({ v: v.id, l: v.name }));
const optCustomers = () => DB.customers.filter(v => v.active !== false).map(v => ({ v: v.id, l: v.name }));
const optAccounts = () => DB.cashAccounts.filter(a => a.active !== false).map(a => ({ v: a.id, l: a.name }));
const optMachines = () => DB.machines.filter(m => m.status !== 'Retired').map(m => ({ v: m.id, l: m.code + ' · ' + m.name }));
const optRoles = () => DB.roles.map(r => ({ v: r, l: r }));
const defWh = itemId => ((byId('items', itemId) || {}).wh) || '';
const go = p => { route = p; try { const h = '#p-' + p.split('/').filter(Boolean).join('-'); if (location.hash !== h) { _hashSet = h; location.hash = h; } } catch (e) { } render(); };
ACT.go = p => { closeAllOv(); go(p); };
const closeAllOv = () => $$('.ov').forEach(o => o.remove());
const routeFromHash = () => { const h = (location.hash || '').slice(1); if (h.indexOf('p-') !== 0) return null; return '/' + h.slice(2).split('-').join('/'); };
/* small shared UI helpers */
function run(fn, okMsg) { try { const r = fn(); if (okMsg) toast(okMsg); render(); return r; } catch (e) { console.error(e); toast(e.message || String(e), 'err'); } }
function cancelForm(o) {
  need(o.mod, 'delete');
  openForm({ title: o.title, note: o.note, fields: [{ n: 'reason', l: 'Reason', t: 'select', req: true, opts: () => optM('cancelReasons') }, { n: 'note', l: 'Remarks', t: 'textarea', ph: 'Add more detail (optional)' }], onSubmit: v => { run(() => o.fn(v), o.done); } });
}
const abtn = (act, id, label, cls) => '<button class="btn sm ' + (cls || '') + '" data-act="' + act + '" data-a="' + esc(id) + '">' + label + '</button>';
const pendTabs = (key, n) => tabsHTML(key, [['pend', 'Pending', n || ''], ['hist', 'History']], 'pend');
const attChips = a => (a || []).length ? '<div class="chips">' + a.map(x => '<span class="chip">' + esc(x.name) + '</span>').join('') + '</div>' : '—';
const cancelledCls = r => r.status === 'Cancelled' ? 'cancelled' : '';
const itemsText = (lines, n) => { const t = lines.map(l => nm('items', l.item, 'code')); return t.slice(0, n || 3).join(', ') + (t.length > (n || 3) ? ' +' + (t.length - (n || 3)) : ''); };
const sumQty = (lines, k) => r3(lines.reduce((s, l) => s + N(l[k || 'qty']), 0));
function closeFormThen(fn) { closeAllOv(); fn(); }

/* ---------- login ---------- */
function renderLogin() {
  const roles = DB.users.filter(u => u.active).map(u => '<button type="button" data-act="fillLogin" data-a="' + esc(u.username) + '"><b>' + esc(u.role) + '</b><small>' + esc(u.username) + '</small></button>').join('');
  let dots = ''; for (let i = 0; i < 16; i++) dots += '<span class="dotp" style="left:' + ((i * 37 + 7) % 96) + '%;width:' + (4 + (i * 5) % 9) + 'px;height:' + (4 + (i * 5) % 9) + 'px;animation-duration:' + (9 + (i * 3) % 9) + 's;animation-delay:-' + ((i * 2.3) % 12).toFixed(1) + 's"></span>';
  $('#root').innerHTML = '<div class="login"><div class="hero"><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span><span class="ring"></span>' + dots + '<div class="logotile"><img src="' + LOGO + '" alt="Sai Enterprises"></div><div><h1>One entry. <em>Everything</em> connected.</h1><p class="rotp">Run your <span class="rot"><b>purchase</b><b>sales</b><b>production</b><b>stock</b><b>petty cash</b><b>maintenance</b></span> from one place.</p><p>Purchase orders, sales dispatch, daily production, live stock, petty cash and machine maintenance, all linked together.</p></div>' +
    '<div class="flow"><span>Purchase Order</span><i>→</i><span>Receiving</span><i>→</i><span>Stock</span><i>→</i><span>Production</span><i>→</i><span>Sales Order</span><i>→</i><span>Dispatch</span></div></div>' +
    '<div class="boxwrap"><form class="box" id="loginForm" novalidate><div class="orb"><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div><div><h2 style="font-size:26px;font-weight:800">Welcome back</h2><p class="muted" style="margin:4px 0 0">Sign in with your username and password.</p></div><div class="ferr" id="lerr" hidden></div><div class="f" style="grid-template-columns:1fr"><div class="fld"><label for="lu">Username</label><input id="lu" autocomplete="username" autofocus placeholder="e.g. admin"></div><div class="fld"><label for="lp">Password</label><div class="pw"><input id="lp" type="password" autocomplete="current-password" placeholder="Your password"><button type="button" class="eye" data-act="showPw" aria-label="Show or hide password" title="Show / hide"><svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div></div></div><button class="btn pri go" style="justify-content:center;padding:12px" type="submit">Sign in</button>' +
    '<div><p class="small muted" style="margin:6px 0">Demo accounts. Tap one to fill the login, then press Sign in. Password is the username followed by 123.</p><div class="demo">' + roles + '</div></div></form></div></div>';
  $('#loginForm').addEventListener('submit', e => { e.preventDefault(); const u = DB.users.find(x => x.username === $('#lu').value.trim().toLowerCase() && x.active); if (!u || u.password !== $('#lp').value) { const er = $('#lerr'), bx = $('#loginForm'); er.hidden = false; er.textContent = 'Wrong username or password'; bx.classList.remove('shake'); void bx.offsetWidth; bx.classList.add('shake'); return; } login(u); });
}
ACT.showPw = () => { const p = $('#lp'); p.type = p.type === 'password' ? 'text' : 'password'; };
ACT.fillLogin = un => { $('#lu').value = un; $('#lp').value = un + '123'; };
function login(u) { ctx.user = u; try { localStorage.setItem(SESS_KEY, u.id); } catch (e) { } log('Login', 'System', u.username, ''); save(); route = firstAllowed(); $('#root').innerHTML = ''; render(); }
ACT.logout = () => { log('Logout', 'System', ctx.user.username, ''); save(); ctx.user = null; try { localStorage.removeItem(SESS_KEY); } catch (e) { } $('#root').innerHTML = ''; render(); };
function firstAllowed() { for (const n of NAV) { if (n.path && can(n.mod, 'view')) return n.path; if (n.items) { const i = n.items.find(x => can(x[2], 'view')); if (i) return i[1]; } } return '/dashboard'; }

/* ---------- shell ---------- */
ICONS.logout = '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>';
const SIDE_KEY = 'sai_side';
let NAVSEL = null, navRoute = '';
const isRail = () => { const a = $('#app'); return !!(a && a.classList.contains('col')) && window.innerWidth > 820; };
const NAVIC = { dashboard: '#2b3a96', purchase: '#dc2626', sales: '#f08a00', production: '#12896a', inventory: '#8a5cd6', cash: '#0e8fb5', maintenance: '#c2410c', masters: '#2b3a96', settings: '#64748b' };
function navHTML() {
  return NAV.map(n => {
    const its = n.items ? n.items.filter(i => can(i[2], 'view')) : null;
    if (n.path || (its && its.length === 1)) { const p = n.path || its[0][1], ok = n.path ? can(n.mod, 'view') : true; return ok ? '<div class="ni" style="--ic:' + (NAVIC[n.k] || '#2b3a96') + '"><a href="#" data-act="go" data-a="' + p + '" data-nav="' + p + '" title="' + esc(n.label) + '">' + ic(n.icon) + '<span class="lb">' + n.label + '</span></a></div>' : ''; }
    if (!its || !its.length) return '';
    return '<div class="ni" style="--ic:' + (NAVIC[n.k] || '#2b3a96') + '" data-ni="' + n.k + '"><button class="nh" data-act="navGrp" data-a="' + n.k + '" aria-expanded="false" data-grp="' + n.k + '" title="' + esc(n.label) + '">' + ic(n.icon) + '<span class="lb">' + n.label + '</span><span class="chev">' + ic('chev') + '</span></button><div class="sub" data-sub="' + n.k + '">' + its.map(i => '<a href="#" data-act="go" data-a="' + i[1] + '" data-nav="' + i[1] + '">' + esc(i[0]) + '</a>').join('') + '</div></div>';
  }).join('');
}
/* phone: bottom icon bar (Home / Purchase / + / Sales / Menu) */
const BN_QUICK = [['po', 'poNew', null, 'Purchase order', 'cart'], ['so', 'soNew', null, 'Sales order', 'truck'], ['production', 'dpeNew', null, 'Production entry', 'factory'], ['cashentry', 'cashNew', 'Expense', 'Expense', 'wallet'], ['invtxn', 'go', '/inventory/transactions', 'Stock transaction', 'box']];
function bnItem(k, label, icon) {
  const n = NAV.find(x => x.k === k); if (!n) return ''; const ok = n.path ? can(n.mod, 'view') : n.items.some(i => can(i[2], 'view'));
  return ok ? '<button type="button" class="bn" data-bn="' + k + '" data-act="bnTap" data-a="' + k + '" style="--ic:' + (NAVIC[k] || '#2b3a96') + '">' + ic(icon) + '<span>' + label + '</span></button>' : '';
}
function bnavHTML() {
  const quick = BN_QUICK.some(q => ACT[q[1]] && can(q[0], 'create'));
  return bnItem('dashboard', 'Home', 'dashboard') + bnItem('purchase', 'Purchase', 'cart') + (quick ? '<button type="button" class="bn-fab" data-act="bnAdd" aria-label="Quick add">' + ic('plus') + '</button>' : '') + bnItem('sales', 'Sales', 'truck') +
    '<button type="button" class="bn" data-act="toggleSide" aria-label="Open menu">' + ic('menu') + '<span>Menu</span></button>';
}
function bnSheet(title, html) {
  bnClose(); const d = document.createElement('div'); d.className = 'bsheet'; d.id = 'bsheet';
  d.innerHTML = '<div class="bs-card" role="dialog" aria-label="' + esc(title) + '"><div class="bs-grab"></div><h4>' + esc(title) + '</h4><div class="bs-list">' + html + '</div></div>';
  d.addEventListener('click', e => { if (e.target === d) bnClose(); }); document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('in'));
}
function bnClose() { const d = $('#bsheet'); if (d) d.remove(); }
ACT.bnTap = k => {
  const n = NAV.find(x => x.k === k); if (!n) return; if (n.path) { bnClose(); ACT.go(n.path); return; }
  const its = n.items.filter(i => can(i[2], 'view')); if (its.length === 1) { bnClose(); ACT.go(its[0][1]); return; }
  bnSheet(n.label, its.map(i => '<button type="button" class="bs-i' + (i[1] === route ? ' on' : '') + '" data-act="bnGo" data-a="' + i[1] + '">' + ic(n.icon) + '<span>' + esc(i[0]) + '</span>' + ic('chev') + '</button>').join(''));
};
ACT.bnGo = p => { bnClose(); ACT.go(p); };
ACT.bnAdd = () => {
  const q = BN_QUICK.filter(x => ACT[x[1]] && can(x[0], 'create')); if (!q.length) return;
  bnSheet('Quick add', q.map(x => '<button type="button" class="bs-i" data-act="bnQuick" data-a="' + x[1] + '"' + (x[2] ? ' data-arg="' + esc(x[2]) + '"' : '') + '>' + ic('plus') + '<span>' + esc(x[3]) + '</span>' + ic(x[4]) + '</button>').join(''));
};
ACT.bnQuick = (a, el) => { bnClose(); ACT[a](el.dataset.arg || undefined); };
function refreshNav() { const n = $('.nav'); if (n) { n.innerHTML = navHTML(); const b = $('#bnav'); if (b) b.innerHTML = bnavHTML(); syncNav(); } }
function buildShell() {
  let col = false; try { col = localStorage.getItem(SIDE_KEY) === '1'; } catch (e) { }
  $('#root').innerHTML = '<div id="loadbar"></div><div id="app" class="' + (col ? 'col' : '') + '"><aside class="side" id="side"><div class="brand"><img class="brand-img" src="' + LOGO + '" alt="Sai Enterprises"><div class="brand-mini">S</div></div><nav class="nav" aria-label="Main">' + navHTML() + '</nav>' +
    '<div class="side-foot"><span class="avatar">' + esc(initials(ctx.user.name)) + '</span><div class="who"><b>' + esc(ctx.user.name) + '</b><small>' + esc(ctx.user.role) + '</small></div><button class="iconbtn sm" data-act="logout" title="Sign out" aria-label="Sign out">' + ic('logout') + '</button></div></aside><div class="scrim" data-act="closeSide"></div>' +
    '<div class="main"><header class="top"><button class="iconbtn menubtn" data-act="toggleSide" aria-label="Toggle menu" title="Menu">' + ic('menu') + '</button><img class="toplogo" src="' + LOGO + '" alt="Sai Enterprises"><div class="search"><svg viewBox="0 0 24 24">' + ICONS.search + '</svg><input id="gsearch" type="search" placeholder="Search PO, order, item, vendor, customer, machine…" autocomplete="off"><div class="menu" id="smenu" hidden style="left:0;right:auto;top:44px;width:min(440px,92vw)"></div></div><span class="sp"></span><span class="live" id="live" title="Current time"><i></i><span id="livet"></span></span>' +
    '<div style="position:relative"><button class="iconbtn" data-act="menu" data-a="notif" aria-label="Notifications">' + ic('bell') + '<span class="dot" id="ndot" hidden></span></button><div class="menu" id="nmenu" hidden></div></div>' +
    '<div style="position:relative"><button class="userchip" data-act="menu" data-a="user"><span class="avatar">' + esc(initials(ctx.user.name)) + '</span><span class="nm small"><b>' + esc(ctx.user.name) + '</b><br><span class="muted">' + esc(ctx.user.role) + '</span></span></button><div class="menu" id="umenu" hidden></div></div></header>' +
    '<main class="content" id="content" tabindex="-1"></main></div><nav class="bnav" id="bnav" aria-label="Quick navigation">' + bnavHTML() + '</nav></div>';
  $('#gsearch').addEventListener('input', e => globalSearch(e.target.value)); navRoute = ''; tickLive();
}
function tickLive() { const t = $('#livet'); if (t) { const d = new Date(); t.textContent = 'Live · ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); } }
if (!window.__liveTimer) window.__liveTimer = setInterval(tickLive, 30000);
function loadBar() { const b = $('#loadbar'); if (!b) return; b.style.transition = 'none'; b.style.opacity = '1'; b.style.width = '0'; void b.offsetWidth; b.style.transition = 'width .35s ease, opacity .3s ease .3s'; b.style.width = '100%'; setTimeout(() => { b.style.opacity = '0'; }, 120); }
document.addEventListener('click', e => { if (!e.target.closest('.menu,[data-act=menu],#gsearch')) $$('.menu').forEach(m => m.hidden = true); });
ACT.toggleSide = () => {
  const s = $('#side'), a = $('#app'); if (window.innerWidth <= 820) { s.classList.toggle('open'); document.body.classList.toggle('noscroll', s.classList.contains('open')); return; }
  a.classList.toggle('col'); try { localStorage.setItem(SIDE_KEY, a.classList.contains('col') ? '1' : '0'); } catch (e) { } syncNav();
};
ACT.closeSide = () => { const s = $('#side'); if (s) s.classList.remove('open'); document.body.classList.remove('noscroll'); };
ACT.navGrp = k => {
  if (isRail()) { const n = NAV.find(x => x.k === k), it = n.items.find(i => can(i[2], 'view')); if (it) ACT.go(it[1]); return; }
  NAVSEL = NAVSEL === k ? '' : k; syncNav();
};
function syncNav() {
  $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === route));
  const grpOf = r => { const n = NAV.find(x => x.items && x.items.some(i => i[1] === r)); return n ? n.k : null; };
  if (route !== navRoute) { navRoute = route; NAVSEL = grpOf(route); }
  $$('.bn[data-bn]').forEach(b => b.classList.toggle('on', b.dataset.bn === 'dashboard' ? route === '/dashboard' : grpOf(route) === b.dataset.bn));
  const rail = isRail();
  NAV.filter(n => n.items).forEach(n => {
    const ni = $('[data-ni="' + n.k + '"]'); if (!ni) return; const open = !rail && NAVSEL === n.k, has = grpOf(route) === n.k;
    ni.classList.toggle('open', open); ni.classList.toggle('active', has); const g = $('[data-grp="' + n.k + '"]'); g.setAttribute('aria-expanded', open);
  });
  $$('.nav a.on').forEach(a => { const ni = a.closest('.ni'); if (ni && !ni.dataset.ni) ni.classList.add('active'); }); $$('.nav .ni:not([data-ni])').forEach(ni => { const a = ni.querySelector('a'); ni.classList.toggle('active', !!a && a.dataset.nav === route); });
}
ACT.menu = w => {
  const id = w === 'notif' ? 'nmenu' : 'umenu', m = $('#' + id), was = m.hidden; $$('.menu').forEach(x => x.hidden = true); if (!was) return;
  if (w === 'notif') {
    const al = alerts(), ev = DB.notifs.slice(0, 5);
    m.innerHTML = '<h4>Alerts (' + al.length + ')</h4>' + (al.length ? al.slice(0, 12).map(a => '<button class="mi" data-act="go" data-a="' + a.route + '"><span class="badge ' + (a.level === 'bad' ? 'b-bad' : a.level === 'warn' ? 'b-warn' : 'b-info') + '">' + (a.level === 'bad' ? 'Urgent' : 'Attention') + '</span> ' + esc(a.msg) + '</button>').join('') : '<div class="empty">No alerts. All good.</div>') + (ev.length ? '<h4>Recent activity</h4>' + ev.map(n => '<div class="mi small"><span class="muted">' + fmtTs(n.ts) + '</span><br>' + esc(n.msg) + '</div>').join('') : '');
  } else m.innerHTML = '<div style="padding:14px"><b>' + esc(ctx.user.name) + '</b><div class="muted small">' + esc(ctx.user.role) + ' · ' + esc(ctx.user.username) + '</div></div><button class="mi" data-act="changePw">Change password</button><button class="mi" data-act="theme">Switch light / dark theme</button><button class="mi" data-act="logout" style="color:var(--bad)">Sign out</button>';
  m.hidden = false;
};
ACT.theme = () => { const r = document.documentElement, cur = r.getAttribute('data-theme') || 'light', nx = cur === 'dark' ? 'light' : 'dark'; r.setAttribute('data-theme', nx); try { localStorage.setItem(THEME_KEY, nx); } catch (e) { } $$('.menu').forEach(m => m.hidden = true); };
ACT.changePw = () => { openForm({ title: 'Change password', fields: [{ n: 'old', l: 'Current password', t: 'password', req: true }, { n: 'nw', l: 'New password (min 6 characters)', t: 'password', req: true }, { n: 'nw2', l: 'Repeat new password', t: 'password', req: true }], onSubmit: v => { if (v.old !== ctx.user.password) throw new Error('Current password is wrong'); if (String(v.nw).length < 6) throw new Error('New password must be at least 6 characters'); if (v.nw !== v.nw2) throw new Error('New passwords do not match'); tx(() => { byId('users', ctx.user.id).password = v.nw; ctx.user = byId('users', ctx.user.id); log('Changed password', 'System', ctx.user.username, ''); }); toast('Password changed'); } }); };
const SEARCH = [['pos', 'Purchase Order', '/purchase/orders', 'no'], ['receipts', 'Receiving', '/purchase/receiving', 'no'], ['sos', 'Sales Order', '/sales/orders', 'no'], ['dispatches', 'Dispatch', '/sales/dispatch', 'no'], ['items', 'Item', '/inventory', 'code', 'name'], ['vendors', 'Vendor', '/masters', 'name'], ['customers', 'Customer', '/masters', 'name'], ['machines', 'Machine', '/maintenance/machines', 'code', 'name']];
function globalSearch(q) {
  const m = $('#smenu'); q = q.trim().toLowerCase(); if (q.length < 2) { m.hidden = true; return; }
  const res = []; SEARCH.forEach(s => DB[s[0]].forEach(r => { const txt = (r[s[3]] + ' ' + (s[4] ? r[s[4]] : '')).toLowerCase(); if (txt.indexOf(q) >= 0 && can(ROUTE_MOD[s[2]] || 'dashboard', 'view')) res.push({ t: s[1], l: r[s[3]] + (s[4] ? ' · ' + r[s[4]] : ''), r: s[2] }); }));
  m.innerHTML = res.length ? res.slice(0, 9).map(x => '<button class="mi" data-act="searchGo" data-a="' + esc(x.r) + '"><span class="badge b-neu">' + esc(x.t) + '</span> ' + esc(x.l) + '</button>').join('') : '<div class="empty">No matches</div>'; m.hidden = false;
}
ACT.searchGo = p => { $('#smenu').hidden = true; $('#gsearch').value = ''; go(p); };

/* ---------- router ---------- */
function resolve(path) {
  if (PAGES[path]) return { fn: PAGES[path], id: null, key: path };
  const parts = path.split('/'), id = parts.pop(), base = parts.join('/'); if (DETAIL[base]) return { fn: DETAIL[base], id, key: base };
  return null;
}
const ROUTE_MOD = {}; NAV.forEach(n => { if (n.path) ROUTE_MOD[n.path] = n.mod; (n.items || []).forEach(i => ROUTE_MOD[i[1]] = i[2]); });
function render() {
  if (!ctx.user) { renderLogin(); return; }
  if (!$('#app')) buildShell();
  const c = $('#content'), keep = route === lastRoute ? c.scrollTop : 0, fresh = route !== lastRoute; lastRoute = route;
  const r = resolve(route); let html;
  try {
    const mod = r ? ROUTE_MOD[r.key] : null;
    if (!r) html = '<div class="empty card"><b>Page not found</b>The page you asked for does not exist. <a href="#" data-act="go" data-a="' + firstAllowed() + '">Go back</a></div>';
    else if (mod && !can(mod, 'view')) html = '<div class="empty card"><b>No access</b>Your role (' + esc(ctx.user.role) + ') cannot open this page. Ask the admin to give you access in Settings.</div>';
    else html = r.fn(r.id);
  } catch (e) { console.error(e); html = '<div class="empty card"><b>Something went wrong</b>' + esc(e.message) + '</div>'; }
  c.innerHTML = html; mountTables(); c.scrollTop = keep; syncNav(); tickLive();
  if (fresh) { animateCounts(c); loadBar(); if (window.innerWidth <= 820) ACT.closeSide(); }
  const n = alerts().filter(a => a.level !== 'info').length, d = $('#ndot'); if (d) { d.hidden = !n; d.textContent = n > 99 ? '99+' : n; }
  const af = AFTER[route]; if (af) af();
}
window.addEventListener('hashchange', () => { if (location.hash === _hashSet) return; const g = routeFromHash(); if (g && ctx.user && resolve(g)) { route = g; render(); } });

/* ---------- reusable: view modal ---------- */
function openView(title, html, footer, wide) {
  const ov = document.createElement('div'); ov.className = 'ov modal';
  ov.innerHTML = '<div class="dlg" role="dialog" aria-modal="true" style="width:min(' + (wide || 860) + 'px,100%);max-height:92vh;display:flex;flex-direction:column"><div class="dh"><h3>' + title + '</h3><button class="xbtn" data-close aria-label="Close">×</button></div><div class="db">' + html + '</div>' + (footer ? '<div class="df">' + footer + '</div>' : '') + '</div>';
  document.body.appendChild(ov); ov.addEventListener('click', e => { if (e.target === ov || e.target.hasAttribute('data-close')) ov.remove(); }); return ov;
}
/* line table used in view dialogs: head=[labels], rows=[[cells]], right-align numeric columns by index */
function linesTable(head, rows, right, foot) {
  return '<div class="tw" style="border:1px solid var(--line);border-radius:10px"><table class="t" style="min-width:0"><thead><tr>' + head.map((h, i) => '<th class="' + ((right || []).indexOf(i) >= 0 ? 'r' : '') + '">' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map((c, i) => '<td class="' + ((right || []).indexOf(i) >= 0 ? 'r' : '') + '">' + c + '</td>').join('') + '</tr>').join('') + '</tbody>' + (foot ? '<tfoot><tr>' + foot.map((c, i) => '<td class="' + ((right || []).indexOf(i) >= 0 ? 'r' : '') + '">' + c + '</td>').join('') + '</tr></tfoot>' : '') + '</table></div>';
}
const totalsFoot = (rows, sumCols, n) => { const out = []; for (let i = 0; i < n; i++) out.push(i === 0 ? 'Total' : sumCols.indexOf(i) >= 0 ? qty(rows.reduce((s, r) => s + N(r[i]), 0)) : ''); return out; };

/* ---------- date-range helper used by dashboards ---------- */
function mkBuckets(from, to) {
  const days = Math.min(366, diffDays(to, from) + 1), step = days <= 16 ? 1 : days <= 120 ? 7 : 30, out = [];
  for (let d = from; d <= to && out.length < 40; d = addDays(d, step)) { const e = addDays(d, step - 1) > to ? to : addDays(d, step - 1); out.push({ from: d, to: e, label: step === 30 ? MON[+d.slice(5, 7) - 1] + ' ' + d.slice(2, 4) : +d.slice(8) + ' ' + MON[+d.slice(5, 7) - 1] }); }
  return out;
}
const DF = { from: addDays(today(), -29), to: today() };
const dfBar = (extra) => '<div class="card" style="padding:10px 14px;margin-bottom:14px"><div class="tbar" style="padding:0"><b class="small muted">PERIOD</b><label class="small muted">From <input type="date" data-df="from" value="' + DF.from + '"></label><label class="small muted">To <input type="date" data-df="to" value="' + DF.to + '"></label>' + [['Today', 0], ['7 days', 6], ['30 days', 29], ['90 days', 89]].map(p => '<button class="btn sm" data-act="dfQuick" data-a="' + p[1] + '">' + p[0] + '</button>').join('') + (extra || '') + '</div></div>';
const inDF = d => d >= DF.from && d <= DF.to;
document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.df; if (!k) return; DF[k] = e.target.value; if (DF.from > DF.to) DF.to = DF.from; render(); });
ACT.jumpRep = () => { const e = $('#repsec'); if (e && e.scrollIntoView) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
ACT.dfQuick = n => { DF.to = today(); DF.from = addDays(today(), -N(n)); render(); };
const hbars = (rows, fmt) => { const mx = Math.max.apply(null, [1].concat(rows.map(r => r.v))); return rows.length ? rows.map(r => '<div class="hbar"><span title="' + esc(r.l) + '" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(r.l) + '</span>' + pbar(r.v, mx, r.cls) + '<b class="small">' + (fmt ? fmt(r.v) : qty(r.v)) + '</b></div>').join('') : '<div class="empty">No data in this period</div>'; };

/* ================= MAIN DASHBOARD ================= */
PAGES['/dashboard'] = () => {
  const t = today(), B = mkBuckets(DF.from, DF.to);
  const pos = DB.pos.filter(p => inDF(p.date) && p.status !== 'Cancelled'), sos = DB.sos.filter(s => inDF(s.date) && s.status !== 'Cancelled');
  const ps = pos.map(poStats), ss = sos.map(soStats), sum = (a, k) => a.reduce((s, x) => s + x[k], 0);
  const ents = DB.dentries.filter(e => e.status === 'Posted'), re = ents.filter(e => inDF(e.date)), te = ents.filter(e => e.date === t);
  const cash = DB.cashEntries.filter(e => e.status === 'Posted' && inDF(e.date)), cin = cash.filter(e => e.kind === 'Received').reduce((s, e) => s + e.amount, 0), cout = cash.filter(e => e.kind === 'Expense').reduce((s, e) => s + e.amount, 0);
  const jobsR = DB.jobs.filter(j => j.status === 'Completed' && inDF(j.endDate || j.date));
  const ledger = DB.txns.filter(x => inDF(x.date));
  const pur = barChart(B.map(b => b.label), [{ name: 'Ordered value', data: B.map(b => pos.filter(p => p.date >= b.from && p.date <= b.to).reduce((s, p) => s + poStats(p).value, 0)), color: 'var(--c1)' }, { name: 'Received value', data: B.map(b => DB.receipts.filter(r => r.status === 'Posted' && r.date >= b.from && r.date <= b.to).reduce((s, r) => s + r.lines.reduce((a, l) => a + l.qty * N(l.rate), 0), 0)), color: 'var(--c3)' }], { fmt: v => inrS(v).replace('₹', '') });
  const sal = barChart(B.map(b => b.label), [{ name: 'Order value', data: B.map(b => sos.filter(s => s.date >= b.from && s.date <= b.to).reduce((a, s) => a + soStats(s).value, 0)), color: 'var(--c2)' }, { name: 'Dispatched value', data: B.map(b => DB.dispatches.filter(r => r.status === 'Posted' && r.date >= b.from && r.date <= b.to).reduce((s, r) => s + r.lines.reduce((a, l) => a + l.qty * N(l.rate), 0), 0)), color: 'var(--c4)' }], { fmt: v => inrS(v).replace('₹', '') });
  const prodT = lineChart(B.map(b => b.label), [{ name: 'Produced', data: B.map(b => ents.filter(e => e.date >= b.from && e.date <= b.to).reduce((s, e) => s + e.produced, 0)), color: 'var(--c1)' }, { name: 'Good', data: B.map(b => ents.filter(e => e.date >= b.from && e.date <= b.to).reduce((s, e) => s + e.good, 0)), color: 'var(--c4)' }]);
  const cashT = barChart(B.map(b => b.label), [{ name: 'Received', data: B.map(b => cash.filter(e => e.kind === 'Received' && e.date >= b.from && e.date <= b.to).reduce((s, e) => s + e.amount, 0)), color: 'var(--c4)' }, { name: 'Expense', data: B.map(b => cash.filter(e => e.kind === 'Expense' && e.date >= b.from && e.date <= b.to).reduce((s, e) => s + e.amount, 0)), color: 'var(--c2)' }], { fmt: v => inrS(v).replace('₹', '') });
  const al = alerts().filter(a => a.level !== 'info').slice(0, 7), low = lowItems().slice(0, 6), acts = DB.logs.filter(l => l.ts.slice(0, 10) === t && l.module !== 'System').slice(0, 7);
  const recent = DB.txns.slice(-8).reverse();
  const hr = new Date().getHours(), greet = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening', openPO = DB.pos.filter(poOpen).length, openSO = DB.sos.filter(soOpen).length;
  const qa = (m, a, arg, l) => can(m, 'create') ? btn(a, arg, ic('plus') + ' ' + l, 'qa') : '';
  const hero = '<div class="hero2"><div class="hl"><small>SAI ENTERPRISES · ' + fmtDate(t) + '</small><h1>' + greet + ', ' + esc((ctx.user.name || '').split(' ')[0]) + '</h1><p>' + openPO + ' purchase order(s) waiting for material · ' + openSO + ' sales order(s) waiting for dispatch · ' + lowItems().length + ' low stock item(s)</p></div><div class="hq">' + qa('po', 'poNew', null, 'Purchase order') + qa('so', 'soNew', null, 'Sales order') + qa('production', 'dpeNew', null, 'Production entry') + qa('cashentry', 'cashNew', 'Expense', 'Expense') + (can('reports', 'view') ? btn('jumpRep', null, ic('chart') + ' Reports', 'qa') : '') + '</div></div>';
  return hero + dfBar() +
    '<div class="sec">Purchase</div><div class="grid g4">' + kpi('Purchase orders', pos.length, inr(sum(ps, 'value')) + ' total value', 'k-pri', '/purchase/orders') + kpi('Pending qty', qty(sum(ps, 'pending')), inr(sum(ps, 'pendValue')) + ' still to receive', 'k-warn', '/purchase/receiving') + kpi('Received qty', qty(sum(ps, 'received')), inr(sum(ps, 'recvValue')) + ' received', 'k-good', '/purchase/receiving') + kpi('Returned qty', qty(sum(ps, 'returned')), inr(sum(ps, 'retValue')) + ' returned to vendors', 'k-bad', '/purchase/returns') + '</div>' +
    '<div class="sec">Sales</div><div class="grid g4">' + kpi('Sales orders', sos.length, inr(sum(ss, 'value')) + ' total value', 'k-pri', '/sales/orders') + kpi('Pending dispatch qty', qty(sum(ss, 'pending')), inr(sum(ss, 'pendValue')) + ' to dispatch', 'k-warn', '/sales/dispatch') + kpi('Dispatched qty', qty(sum(ss, 'dispatched')), inr(sum(ss, 'dispValue')) + ' dispatched', 'k-good', '/sales/dispatch') + kpi('Returned qty', qty(sum(ss, 'returned')), inr(sum(ss, 'retValue')) + ' returned by customers', 'k-bad', '/sales/returns') + '</div>' +
    '<div class="sec">Production, inventory and cash</div><div class="grid g4">' + kpi("Today's production", qty(te.reduce((s, e) => s + e.good, 0)), qty(te.reduce((s, e) => s + e.produced, 0)) + ' produced today', 'k-pri', '/production') + kpi('Produced in period', qty(re.reduce((s, e) => s + e.good, 0)), pct(re.reduce((s, e) => s + e.rejected, 0), re.reduce((s, e) => s + e.produced, 0)) + '% rejection', 'k-good', '/production') + kpi('Stock value', inr(stockValue()), DB.items.filter(i => i.active !== false).length + ' items', 'k-pri', '/inventory') + kpi('Low or out of stock', lowItems().length, 'items below minimum', lowItems().length ? 'k-bad' : 'k-good', '/inventory') +
    kpi('Cash balance', inr(cashTotal()), DB.cashAccounts.length + ' accounts', 'k-pri', '/cash') + kpi('Cash received', inr(cin), 'in period', 'k-good', '/cash/entries') + kpi('Cash expense', inr(cout), 'in period', 'k-bad', '/cash/entries') + kpi('Cash net', inr(cin - cout), 'received minus expense', cin - cout < 0 ? 'k-warn' : 'k-good', '/cash') + '</div>' +
    '<div class="sec">Maintenance</div><div class="grid g4">' + kpi('Machines', DB.machines.length, '', 'k-pri', '/maintenance/machines') + kpi('Running', DB.machines.filter(m => m.status === 'Running').length, '', 'k-good', '/maintenance/machines') + kpi('Under repair', DB.machines.filter(m => m.status === 'Breakdown' || m.status === 'Under Maintenance').length, DB.machines.filter(m => m.status === 'Breakdown').length + ' in breakdown', 'k-bad', '/maintenance/machines') + kpi('Repair cost', inr(jobsR.reduce((s, j) => s + jobCost(j), 0)), jobsR.length + ' jobs completed in period', 'k-warn', '/maintenance') + '</div>' +
    '<div class="sec">Trends</div><div class="grid g2"><div class="card"><div class="ch"><h3>Purchase: ordered vs received</h3></div><div class="cb">' + pur + '</div></div><div class="card"><div class="ch"><h3>Sales: ordered vs dispatched</h3></div><div class="cb">' + sal + '</div></div><div class="card"><div class="ch"><h3>Production trend</h3></div><div class="cb">' + prodT + '</div></div><div class="card"><div class="ch"><h3>Petty cash</h3></div><div class="cb">' + cashT + '</div></div></div>' +
    reportsSection() +
    '<div class="sec">Attention</div><div class="grid g3"><div class="card"><div class="ch"><h3>Critical notifications</h3></div><div class="cb">' + (al.length ? al.map(a => '<div class="sev ' + a.level + '" data-act="go" data-a="' + a.route + '">' + esc(a.msg) + '</div>').join('') : '<div class="empty">No alerts. All good.</div>') + '</div></div>' +
    '<div class="card"><div class="ch"><h3>Low stock</h3>' + btn('go', '/inventory', 'Open stock', 'sm') + '</div><div class="cb list">' + (low.length ? low.map(i => '<div class="li"><span>' + esc(i.name) + '<br><span class="small muted">' + esc(i.code) + ' · minimum ' + qty(i.min) + '</span></span><b class="' + (onHand(i.id) <= 0 ? 'neg' : '') + '">' + qty(onHand(i.id)) + '</b></div>').join('') : '<div class="empty">All items above minimum</div>') + '</div></div>' +
    '<div class="card"><div class="ch"><h3>Today\'s activity</h3></div><div class="cb list">' + (acts.length ? acts.map(l => '<div class="li"><span class="small">' + esc(l.action + ' · ' + l.module + ' ' + l.ref) + '<br><span class="muted">' + esc(l.user) + ' · ' + l.ts.slice(11, 16) + '</span></span></div>').join('') : '<div class="empty">No activity yet today</div>') + '</div></div></div>' +
    '<div class="sec">Latest stock movements</div><div class="card"><div class="tw"><table class="t"><thead><tr><th>Date</th><th>Source</th><th>Type</th><th>Item</th><th class="r">IN</th><th class="r">OUT</th><th>Reference</th></tr></thead><tbody>' + (recent.length ? recent.map(x => '<tr class="clk" data-act="go" data-a="/inventory/ledger"><td>' + fmtDate(x.date) + '</td><td>' + badge(x.source) + '</td><td>' + esc(x.type) + '</td><td>' + esc(itemLbl(x.item)) + '</td><td class="r">' + (x.qtyIn ? '<span class="pos">+' + qty(x.qtyIn) + '</span>' : '') + '</td><td class="r">' + (x.qtyOut ? '<span class="neg">-' + qty(x.qtyOut) + '</span>' : '') + '</td><td class="mono">' + esc(x.refNo) + '</td></tr>').join('') : '<tr><td colspan="7" class="empty">No stock movement yet</td></tr>') + '</tbody></table></div></div>';
};

/* ---------- styled dropdowns inside forms; selects with 8+ options get a search box ---------- */
let CSPOP = null;
function csClose() { if (CSPOP) { CSPOP.remove(); CSPOP = null; } }
function csLabel(sel, btn) { const o = sel.options[sel.selectedIndex], t = btn.querySelector('.t'); const has = o && o.value !== ''; t.textContent = o ? o.textContent : ''; btn.classList.toggle('ph', !has); }
function csOpen(sel, btn) {
  csClose(); const r = btn.getBoundingClientRect(), pop = document.createElement('div'); pop.className = 'cs-pop'; CSPOP = pop;
  const below = window.innerHeight - r.bottom, up = below < 300 && r.top > below, w = Math.max(r.width, 220);
  pop.style.cssText = 'left:' + Math.min(r.left, window.innerWidth - w - 8) + 'px;width:' + w + 'px;' + (up ? 'bottom:' + (window.innerHeight - r.top + 4) + 'px' : 'top:' + (r.bottom + 4) + 'px');
  pop.innerHTML = '<input type="search" placeholder="Type to search…" aria-label="Search options" autocomplete="off"><div class="cs-list" role="listbox"></div>';
  document.body.appendChild(pop); const inp = pop.querySelector('input'), list = pop.querySelector('.cs-list'); let act = -1, shown = [];
  const draw = q => { q = q.trim().toLowerCase(); shown = [...sel.options].filter(o => !q || o.textContent.toLowerCase().indexOf(q) >= 0); list.innerHTML = shown.length ? shown.map((o, i) => '<button type="button" role="option" data-i="' + i + '" class="' + (o.value === sel.value ? 'sel' : '') + '">' + (o.value === '' ? '<span class="muted">' + esc(o.textContent || '— none —') + '</span>' : esc(o.textContent)) + '</button>').join('') : '<div class="none">No match</div>'; act = -1; };
  const pick = o => { sel.value = o.value; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); csLabel(sel, btn); csClose(); btn.focus(); };
  const hl = () => { [...list.children].forEach((b, i) => b.classList.toggle('act', i === act)); const a = list.children[act]; if (a && a.scrollIntoView) a.scrollIntoView({ block: 'nearest' }); };
  if (sel.options.length < 5) inp.style.display = 'none';
  draw(''); const selIdx = shown.findIndex(o => o.value === sel.value); if (selIdx >= 0) { act = selIdx; setTimeout(hl, 0); }
  inp.addEventListener('input', () => draw(inp.value));
  inp.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); act = Math.min(shown.length - 1, act + 1); hl(); } else if (e.key === 'ArrowUp') { e.preventDefault(); act = Math.max(0, act - 1); hl(); } else if (e.key === 'Enter') { e.preventDefault(); const o = shown[act >= 0 ? act : 0]; if (o) pick(o); } else if (e.key === 'Escape') { e.stopPropagation(); csClose(); btn.focus(); } });
  pop.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); csClose(); btn.focus(); } });
  list.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) pick(shown[+b.dataset.i]); });
  if (sel.options.length >= 5 && window.innerWidth > 820) setTimeout(() => inp.focus(), 0); else if (sel.options.length >= 5) { /* phone: do not pop the keyboard unasked */ list.tabIndex = 0; }  else { list.tabIndex = 0; setTimeout(() => list.focus(), 0); }
}
function enhanceSelects() {
  $$('.ov select:not(.cs-done)').forEach(sel => {
    sel.classList.add('cs-done'); if (sel.options.length < 2 || sel.multiple) return;
    const wrap = document.createElement('div'); wrap.className = 'cs' + (sel.disabled ? ' dis' : ''); const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'cs-btn'; btn.disabled = sel.disabled;
    btn.innerHTML = '<span class="t"></span><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>'; sel.parentNode.insertBefore(wrap, sel); wrap.appendChild(btn); wrap.appendChild(sel); sel.classList.add('cs-hidden'); sel.tabIndex = -1; csLabel(sel, btn);
    btn.addEventListener('click', () => { if (CSPOP) csClose(); else csOpen(sel, btn); });
    sel.addEventListener('change', () => csLabel(sel, btn));
  });
}
document.addEventListener('mousedown', e => { if (CSPOP && !e.target.closest('.cs-pop,.cs-btn')) csClose(); });
window.addEventListener('resize', csClose); document.addEventListener('scroll', e => { if (CSPOP && !(e.target.closest && e.target.closest('.cs-pop'))) csClose(); }, true);
function labelTables() {
  $$('table.t, .lines table').forEach(t => {
    const ths = [...t.querySelectorAll('thead th')].map(x => x.textContent.trim()); if (!ths.length) return;
    t.querySelectorAll('tbody tr, tfoot tr').forEach(tr => { if (tr.dataset.lb) return; let i = 0; [...tr.children].forEach(td => { if (td.dataset.label === undefined) td.dataset.label = (td.colSpan > 1 ? '' : ths[i] || ''); i += td.colSpan || 1; }); tr.dataset.lb = '1'; });
  });
}
(function () { let q = 0; const mo = new MutationObserver(() => { if (q) return; q = requestAnimationFrame(() => { q = 0; labelTables(); enhanceSelects(); }); }); mo.observe(document.body, { childList: true, subtree: true }); })();
