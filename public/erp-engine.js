/* --- logo.js --- */
const LOGO='data:image/jpeg;base64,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IiIiIiIiIiImERYRU5G5zgZ8U5QeoB9VVERcXxMkBD2hw8HDIVmrtLWavOZ7fATvu1oB+ivapgFaZaaKYYkaD5he2SOYctOFgNbwosdS7MRqYHH+xJkfJ2forBV8Gnh3+jXYE9zZYsfUKXcBAAOgwqafZi1zauhAPhp+inxXesj7sh9dVA1Vwmv8JJYaeYeDXEFWSq0DqWnzm0zuA74yHZ+C2UwPBMAKql2GoHdxzm+qnx7S1be9g+i1UnsF0pye1ttbGD3GA4Vump5ojh8D2/44yFt2WrpdSxP+9DG71aCob9g2fkmPqFMbtVJ+aMe61CcSAdyP+bC6S/u7T4ArbqSyW6b/AGlvpH/4oWn9F5ZNJ2SX79ooj/0W/wAFHdsLL+WYe33Upu1reLoj7rUl4Ye5mfHZdJDXdQ3b0K20OhNOE5Nloj/0wuP9ANNH/wAFox/014/kepH90fNbRtdDnWI+4Wo72MHc36LqPJvlrfotvP8As/0yP/BaI+sa7Y9EaeiOWWWiH/SC2N2KqRxlHzWf5vg5RH3C03eIu4N38guApy47Qkk9P3J3+i3VZpmzx45bTQjH/Ab/AAXsittJF/s6SBn+GMD9FvZsU/8ANN8vuvJ2yaO7D8/stKYbHdKggU1ruEp/4dM4gfRXOm4cauriOysFdjxlj5B9cLcwRtaMYACryjwUyPY2FvfkJWh+2lR/bjA91qhR8CtXVjR2sNJTHwmmz9AFk1v9m2qPKa+9xR56tp6fJHxK2J5QPH5pyjwCs4dmKGPi0nzKgTbV3GTg8N8h/wBqIrd7PelaVzXVUtdWuHdJKGj5Nws0tHD/AE1Zi11FZqJjx+Ixh7h8TuspAAVQMK1ht9ND/TjA9FUT3Krn/qyk+q62QsjaA1gaPBowufKM571VFMAwoWVQADx+aqBhEWVhERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERFhZRERZWERERERERERERERERERERERERERERERERERERERERERERF//9k=';

/* --- core.js --- */
'use strict';
/* ===================== SAI ENTERPRISES ERP — core utilities & UI kit ===================== */
const APP_KEY = 'sai_erp_v2', SESS_KEY = 'sai_erp_session', THEME_KEY = 'sai_erp_theme';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.prototype.slice.call(el.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const N = v => { const n = parseFloat(v); return isFinite(n) ? n : 0; };
const r2 = n => Math.round((n + Number.EPSILON) * 100) / 100;
const r3 = n => Math.round((n + Number.EPSILON) * 1000) / 1000;
const inr = n => '₹' + N(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const inrS = n => { n = N(n); const a = Math.abs(n); const s = a >= 1e7 ? (a / 1e7).toFixed(2) + ' Cr' : a >= 1e5 ? (a / 1e5).toFixed(2) + ' L' : a >= 1e3 ? (a / 1e3).toFixed(1) + 'k' : a.toFixed(0); return (n < 0 ? '-₹' : '₹') + s; };
const qty = n => N(r3(n)).toLocaleString('en-IN', { maximumFractionDigits: 3 });
const pct = (a, b) => b > 0 ? Math.round(a / b * 1000) / 10 : 0;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Kolkata' });
const nowTs = () => new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' });
const addDays = (d, n) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const addMonths = (d, n) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCMonth(x.getUTCMonth() + n); return x.toISOString().slice(0, 10); };
const diffDays = (a, b) => Math.round((Date.parse(a) - Date.parse(b)) / 864e5);
const fmtDate = d => { if (!d) return '—'; const p = String(d).slice(0, 10).split('-'); return p.length < 3 ? d : p[2] + ' ' + MON[+p[1] - 1] + ' ' + p[0]; };
const fmtTs = t => t ? fmtDate(t) + ' ' + String(t).slice(11, 16) : '—';
const fyOf = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7), s = m >= 4 ? y : y - 1; return String(s).slice(2) + String(s + 1).slice(2); };
const initials = n => String(n || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
const strip = h => String(h == null ? '' : h).replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
let _uid = 0;
const uid = () => 'i' + Date.now().toString(36) + (++_uid).toString(36) + Math.random().toString(36).slice(2, 5);
const ctx = { user: null };

/* ---------- icons ---------- */
const ICONS = {
  dashboard: '<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  factory: '<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/>',
  box: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  check: '<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>',
  settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  menu: '<path d="M4 12h16M4 6h16M4 18h16"/>',
  chev: '<path d="m9 18 6-6-6-6"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  printer: '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'
};
const ic = n => '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>';

/* ---------- status badges ---------- */
function badgeCls(s) {
  s = String(s || '');
  if (/^(Posted|Completed|Running|Approved|Active|In Stock|Received|Delivered|Balanced|Increase)/i.test(s)) return 'b-good';
  if (/^(Pending|Partial|In Progress|Under Maintenance|Low Stock|Warning|Attention|Decrease)/i.test(s)) return 'b-warn';
  if (/^(Rejected|Cancelled|Short Closed|Breakdown|Out of Stock|Retired|Inactive|Reversal|Urgent)/i.test(s)) return 'b-bad';
  if (/^(Open|Purchase|Sales|Production|Manual|Maintenance|Adjustment|Transfer)/i.test(s)) return 'b-info';
  return 'b-neu';
}
const badge = s => '<span class="badge ' + badgeCls(s) + '">' + esc(s == null || s === '' ? '—' : s) + '</span>';
const link = (route, text, mono) => '<a href="#" data-act="go" data-a="' + esc(route) + '"' + (mono ? ' class="mono"' : '') + '>' + esc(text) + '</a>';

/* ---------- toast / confirm ---------- */
function toast(msg, type) {
  let w = $('.toasts'); if (!w) { w = document.createElement('div'); w.className = 'toasts'; document.body.appendChild(w); }
  const t = document.createElement('div'); t.className = 'toast ' + (type || 'ok'); t.textContent = msg; w.appendChild(t);
  setTimeout(() => t.remove(), type === 'err' ? 6000 : 3400);
}
function closeOv(el) { const o = el ? el.closest('.ov') : $$('.ov').pop(); if (o) o.remove(); }
function confirmBox(o) {
  const ov = document.createElement('div'); ov.className = 'ov modal';
  ov.innerHTML = '<div class="dlg" role="dialog" aria-modal="true"><div class="dh"><h3>' + esc(o.title || 'Please confirm') + '</h3><button class="xbtn" data-close aria-label="Close">×</button></div><div class="db"><div class="ferr" hidden id="cb-err"></div><p style="margin:0 0 10px">' + (o.html || esc(o.msg || '')) + '</p>' +
    (o.input ? '<div class="f"><div class="fld full"><label>' + esc(o.input) + (o.inputReq ? ' <i>*</i>' : '') + '</label><textarea id="cb-in"></textarea></div></div>' : '') + '</div><div class="df"><button class="btn" data-close>Cancel</button><button class="btn ' + (o.danger ? 'danger' : 'pri') + '" id="cb-ok">' + esc(o.ok || 'Confirm') + '</button></div></div>';
  document.body.appendChild(ov);
  ov.addEventListener('click', e => { if (e.target === ov || e.target.hasAttribute('data-close')) ov.remove(); });
  $('#cb-ok', ov).addEventListener('click', () => {
    const v = o.input ? $('#cb-in', ov).value.trim() : '';
    if (o.input && o.inputReq && !v) { const er = $('#cb-err', ov); er.hidden = false; er.textContent = o.input + ' is required'; return; }
    try { o.onOk(v); ov.remove(); } catch (e) { const er = $('#cb-err', ov); er.hidden = false; er.textContent = e.message; }
  });
  const ta = $('#cb-in', ov); if (ta) ta.focus();
}

/* ---------- action registry ---------- */
const ACT = {};
document.addEventListener('click', e => {
  const el = e.target.closest && e.target.closest('[data-act]'); if (!el) return;
  const fn = ACT[el.dataset.act]; if (!fn) return;
  e.preventDefault();
  try { fn(el.dataset.a, el, e); } catch (err) { console.error(err); toast(err.message || String(err), 'err'); }
});

/* ---------- tables ---------- */
const TS = {}, TBL = {};
function tableHTML(id, cfg) {
  TBL[id] = cfg;
  const s = TS[id] || (TS[id] = { q: '', sort: cfg.sort == null ? null : cfg.sort, dir: cfg.dir || 1, page: 1, f: {} });
  const fl = (cfg.filters || []).map(f => '<select data-tf="' + id + '" data-k="' + f.k + '" aria-label="' + esc(f.label) + '"><option value="">' + esc(f.label) + ': All</option>' +
    f.opts().map(o => { const v = typeof o === 'object' ? o.v : o, l = typeof o === 'object' ? o.l : o; return '<option value="' + esc(v) + '"' + (s.f[f.k] === v ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join('') + '</select>').join('');
  return '<div class="card" id="tw-' + id + '">' + (cfg.title ? '<div class="ch"><h3>' + cfg.title + '</h3><div class="actions">' + (cfg.head || '') + '</div></div>' : '') +
    '<div class="tbar">' + (cfg.search ? '<input class="q" type="search" placeholder="Search…" aria-label="Search" data-tq="' + id + '" value="' + esc(s.q) + '">' : '') + fl + '<span style="flex:1"></span>' +
    (cfg.imp && can(cfg.mod || 'reports', 'create') ? '<button class="btn sm" data-act="impOpen" data-a="' + cfg.imp + '">' + ic('upload') + ' Import</button>' : '') +
    (cfg.export && can(cfg.mod || 'reports', 'export') ? '<button class="btn sm" data-act="tblExport" data-a="' + id + '" data-k="xlsx">' + ic('download') + ' Excel</button><button class="btn sm" data-act="tblExport" data-a="' + id + '" data-k="pdf">' + ic('download') + ' PDF</button>' : '') + '</div>' +
    '<div class="tw" id="tb-' + id + '"></div><div class="pager" id="pg-' + id + '"></div></div>';
}
function tableRows(id) {
  const cfg = TBL[id], s = TS[id]; let rows = typeof cfg.rows === 'function' ? cfg.rows() : cfg.rows;
  const q = s.q.toLowerCase().trim();
  if (q && cfg.search) rows = rows.filter(r => cfg.search(r).toLowerCase().indexOf(q) >= 0);
  (cfg.filters || []).forEach(f => { if (s.f[f.k]) rows = rows.filter(r => String(f.get(r)) === s.f[f.k]); });
  if (s.sort != null) {
    const c = cfg.cols[s.sort], g = c.sort || (r => r[c.k]);
    rows = rows.slice().sort((a, b) => { const x = g(a), y = g(b); return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x == null ? '' : x).localeCompare(String(y == null ? '' : y), undefined, { numeric: true })) * s.dir; });
  }
  return rows;
}
function drawTable(id) {
  const cfg = TBL[id], s = TS[id], tb = $('#tb-' + id); if (!tb) return;
  const all = tableRows(id), ps = cfg.pageSize || 10, pages = Math.max(1, Math.ceil(all.length / ps));
  if (s.page > pages) s.page = pages;
  const rows = all.slice((s.page - 1) * ps, s.page * ps);
  const th = cfg.cols.map((c, i) => '<th class="' + (c.r ? 'r ' : '') + (c.nosort ? '' : 'sort') + '"' + (c.nosort ? '' : ' data-ts="' + id + '" data-i="' + i + '"') + '>' + esc(c.label) + (s.sort === i ? (s.dir > 0 ? ' ▲' : ' ▼') : '') + '</th>').join('');
  let body;
  if (!all.length) body = '<div class="empty"><b>' + esc(cfg.emptyTitle || 'Nothing to show yet') + '</b>' + esc(cfg.empty || 'No records match the current search or filters.') + '</div>';
  else body = '<table class="t"><thead><tr>' + th + '</tr></thead><tbody>' + rows.map(r => '<tr class="' + (cfg.rowAct ? 'clk ' : '') + (cfg.rowCls ? cfg.rowCls(r) : '') + '"' + (cfg.rowAct ? ' data-act="' + cfg.rowAct + '" data-a="' + esc(r.id) + '"' : '') + '>' + cfg.cols.map(c => '<td class="' + (c.r ? 'r ' : '') + (c.act ? 'act' : '') + '">' + (c.fmt ? c.fmt(r) : esc(r[c.k])) + '</td>').join('') + '</tr>').join('') + '</tbody>' + (cfg.foot ? '<tfoot>' + cfg.foot(all) + '</tfoot>' : '') + '</table>';
  tb.innerHTML = body;
  const pg = $('#pg-' + id);
  pg.innerHTML = '<span>' + (all.length ? ((s.page - 1) * ps + 1) + '–' + Math.min(all.length, s.page * ps) + ' of ' + all.length : '0 records') + '</span><span class="pg"><button class="btn sm" data-act="tblPage" data-a="' + id + '" data-d="-1"' + (s.page <= 1 ? ' disabled' : '') + '>Prev</button> Page ' + s.page + ' / ' + pages + ' <button class="btn sm" data-act="tblPage" data-a="' + id + '" data-d="1"' + (s.page >= pages ? ' disabled' : '') + '>Next</button></span>';
}
function mountTables() { Object.keys(TBL).forEach(id => { if ($('#tb-' + id)) drawTable(id); }); }
ACT.tblPage = (id, el) => { TS[id].page += +el.dataset.d; drawTable(id); };
ACT.tblExport = (id, el) => {
  const cfg = TBL[id], rows = tableRows(id), cols = cfg.cols.filter(c => !c.act);
  exportData(cfg.export, cols.map(c => c.label), rows.map(r => cols.map(c => c.txt ? c.txt(r) : c.fmt ? strip(c.fmt(r)) : r[c.k])), el && el.dataset.k || 'xlsx');
};
document.addEventListener('input', e => { const id = e.target.dataset && e.target.dataset.tq; if (id) { TS[id].q = e.target.value; TS[id].page = 1; drawTable(id); } });
document.addEventListener('change', e => { const id = e.target.dataset && e.target.dataset.tf; if (id) { TS[id].f[e.target.dataset.k] = e.target.value; TS[id].page = 1; drawTable(id); } });
document.addEventListener('click', e => {
  const th = e.target.closest && e.target.closest('th[data-ts]'); if (!th) return;
  const id = th.dataset.ts, i = +th.dataset.i, s = TS[id];
  if (s.sort === i) s.dir = -s.dir; else { s.sort = i; s.dir = 1; } drawTable(id);
});

/* ---------- forms (slide-over) ---------- */
let FS = null;
function optList(f, v, row) { const o = typeof f.opts === 'function' ? f.opts(v, row) : (f.opts || []); return o.map(x => typeof x === 'object' ? x : { v: x, l: x }); }
function fieldHTML(f, v) {
  if (f.showIf && !f.showIf(v)) return '';
  const val = v[f.n], req = f.req ? ' <i>*</i>' : '', cls = 'fld' + (f.full || f.t === 'lines' || f.t === 'textarea' || f.t === 'files' || f.t === 'head' ? ' full' : '');
  let inner;
  if (f.t === 'head') return '<div class="fld full"><h4 style="margin-top:6px">' + esc(f.l) + '</h4></div>';
  if (f.t === 'html') return '<div class="fld full">' + f.html(v) + '</div>';
  const dis = f.ro ? ' disabled' : '';
  if (f.t === 'select') inner = '<select name="' + f.n + '"' + dis + (f.reload ? ' data-reload' : '') + '>' + (f.noblank ? '' : '<option value="">Select…</option>') + optList(f, v).map(o => '<option value="' + esc(o.v) + '"' + (String(val) === String(o.v) ? ' selected' : '') + '>' + esc(o.l) + '</option>').join('') + '</select>';
  else if (f.t === 'textarea') inner = '<textarea name="' + f.n + '"' + dis + ' placeholder="' + esc(f.ph || '') + '">' + esc(val || '') + '</textarea>';
  else if (f.t === 'checkbox') inner = '<label style="display:flex;gap:8px;align-items:center;font-weight:500;color:var(--ink)"><input type="checkbox" name="' + f.n + '"' + (val ? ' checked' : '') + dis + (f.reload ? ' data-reload' : '') + '> ' + esc(f.cb || f.l) + '</label>';
  else if (f.t === 'out') inner = '<div class="ro" data-out="' + f.n + '"></div>';
  else if (f.t === 'files') inner = '<input type="file" multiple' + (f.accept ? ' accept="' + esc(f.accept) + '"' : '') + ' data-files="' + f.n + '"><div class="chips" id="fc-' + f.n + '">' + ((FS.files[f.n] || []).map(a => '<span class="chip">' + esc(a.name) + '</span>').join('')) + '</div>';
  else if (f.t === 'image') inner = '<input type="file" accept="image/*" data-image="' + f.n + '"><div id="fi-' + f.n + '">' + (FS.images[f.n] ? '<img class="img" style="max-width:220px" alt="" src="' + FS.images[f.n] + '">' : '') + '</div>';
  else if (f.t === 'lines') return '<div class="' + cls + '"><label>' + esc(f.l) + req + '</label>' + linesHTML(f, v) + '</div>';
  else inner = '<input name="' + f.n + '" type="' + (f.t || 'text') + '" value="' + esc(val == null ? '' : val) + '"' + (f.step ? ' step="' + f.step + '"' : f.t === 'number' ? ' step="any"' : '') + (f.min != null ? ' min="' + f.min + '"' : '') + (f.max != null ? ' max="' + f.max + '"' : '') + dis + ' placeholder="' + esc(f.ph || '') + '"' + (f.reload ? ' data-reload' : '') + '>';
  return '<div class="' + cls + '">' + (f.t === 'checkbox' ? '' : '<label>' + esc(f.l) + req + '</label>') + inner + (f.hint ? '<span class="hint">' + esc(f.hint) + '</span>' : '') + '</div>';
}
function linesHTML(f, v) {
  const rows = FS.rows[f.n] || [], cols = f.cols.filter(c => !c.showIf || c.showIf(v));
  return '<div class="lines" data-lines="' + f.n + '"><table><thead><tr>' + cols.map(c => '<th style="' + (c.w ? 'width:' + c.w : '') + '">' + esc(c.l) + '</th>').join('') + (f.fixed ? '' : '<th style="width:34px"></th>') + '</tr></thead><tbody>' +
    rows.map((r, i) => '<tr data-i="' + i + '">' + cols.map(c => {
      if (c.t === 'calc') return '<td><span class="calc" data-calc="' + c.n + '">' + (c.calc ? c.calc(r, v) : '') + '</span></td>';
      if (c.t === 'text-ro') return '<td><span class="calc">' + esc(r[c.n]) + '</span></td>';
      if (c.t === 'select') return '<td><select data-ln="' + c.n + '">' + '<option value="">Select…</option>' + optList(c, v, r).map(o => '<option value="' + esc(o.v) + '"' + (String(r[c.n]) === String(o.v) ? ' selected' : '') + '>' + esc(o.l) + '</option>').join('') + '</select></td>';
      return '<td><input data-ln="' + c.n + '" type="' + (c.t || 'text') + '" value="' + esc(r[c.n] == null ? '' : r[c.n]) + '"' + (c.t === 'number' ? ' step="' + (c.step || 'any') + '" min="' + (c.min == null ? 0 : c.min) + '"' : '') + (c.ro ? ' disabled' : '') + '></td>';
    }).join('') + (f.fixed ? '' : '<td><button type="button" class="xbtn" data-lrm="' + f.n + '" data-i="' + i + '" aria-label="Remove line">×</button></td>') + '</tr>').join('') +
    '</tbody></table>' + (f.fixed ? '' : '<div class="add"><button type="button" class="btn sm" data-ladd="' + f.n + '">' + ic('plus') + ' ' + esc(f.addLabel || 'Add line') + '</button></div>') + (f.foot ? '<div class="add right" data-lfoot="' + f.n + '"></div>' : '') + '</div>';
}
function collectForm(root) {
  const v = FS.values;
  FS.cfg.fields.forEach(f => {
    if (f.t === 'lines' || f.t === 'files' || f.t === 'image' || f.t === 'out' || f.t === 'head' || f.t === 'html') return;
    const el = $('[name="' + f.n + '"]', root); if (!el) return;
    v[f.n] = el.type === 'checkbox' ? el.checked : el.value;
  });
  $$('[data-lines]', root).forEach(box => {
    const n = box.dataset.lines, rows = FS.rows[n];
    $$('tbody tr', box).forEach(tr => { const r = rows[+tr.dataset.i]; $$('[data-ln]', tr).forEach(inp => { r[inp.dataset.ln] = inp.value; }); });
  });
  Object.keys(FS.files).forEach(n => v[n] = FS.files[n]); Object.keys(FS.images).forEach(n => v[n] = FS.images[n]);
  Object.keys(FS.rows).forEach(n => v[n] = FS.rows[n]);
  return v;
}
function refreshCalc(root) {
  const v = FS.values;
  if (FS.cfg.calc) { const o = FS.cfg.calc(v) || {}; Object.keys(o).forEach(k => { const el = $('[data-out="' + k + '"]', root); if (el) el.innerHTML = o[k]; }); }
  FS.cfg.fields.filter(f => f.t === 'lines').forEach(f => {
    $$('[data-lines="' + f.n + '"] tbody tr', root).forEach(tr => { const r = FS.rows[f.n][+tr.dataset.i]; f.cols.forEach(c => { if (c.t === 'calc') { const s = $('[data-calc="' + c.n + '"]', tr); if (s) s.innerHTML = c.calc(r, v); } }); });
    const ft = $('[data-lfoot="' + f.n + '"]', root); if (ft && f.foot) ft.innerHTML = f.foot(FS.rows[f.n], v);
  });
}
function renderFormBody(root) {
  const v = FS.values;
  $('.fbody', root).innerHTML = '<div class="f">' + FS.cfg.fields.map(f => fieldHTML(f, v)).join('') + '</div>';
  refreshCalc(root);
}
function openForm(cfg) {
  FS = { cfg, values: Object.assign({}, cfg.values || {}), rows: {}, files: {}, images: {} };
  cfg.fields.forEach(f => {
    if (f.t === 'lines') { FS.rows[f.n] = (FS.values[f.n] || []).map(r => Object.assign({}, r)); if (!FS.rows[f.n].length && !f.fixed) FS.rows[f.n] = [f.blank ? f.blank() : {}]; }
    if (f.t === 'files') FS.files[f.n] = (FS.values[f.n] || []).slice();
    if (f.t === 'image') FS.images[f.n] = FS.values[f.n] || '';
  });
  const ov = document.createElement('div'); ov.className = 'ov modal';
  const tn = /cancel|reject|delete|clear/i.test(cfg.title) ? 'red' : /return|repair|service|machine|adjust/i.test(cfg.title) ? 'amber' : /receiv|dispatch|cash|expense/i.test(cfg.title) ? 'green' : /production|stock|transfer|manual/i.test(cfg.title) ? 'violet' : '';
  ov.innerHTML = '<form class="drawer' + (tn ? ' tone-' + tn : '') + (cfg.wide ? ' wide' : '') + '" novalidate role="dialog" aria-modal="true"><div class="dh"><h3>' + esc(cfg.title) + '</h3><button type="button" class="xbtn" data-close aria-label="Close">×</button></div><div class="db"><div class="ferr" id="ferr" hidden></div>' + (cfg.note ? '<p class="muted" style="margin-top:0">' + cfg.note + '</p>' : '') + '<div class="fbody"></div></div><div class="df"><button type="button" class="btn" data-close>Cancel</button>' + (cfg.extra || '') + '<button type="submit" class="btn pri">' + esc(cfg.submit || 'Save') + '</button></div></form>';
  document.body.appendChild(ov);
  const form = $('form', ov);
  renderFormBody(form);
  ov.addEventListener('mousedown', e => { ov._down = e.target === ov; });
  ov.addEventListener('click', e => { if ((e.target === ov && ov._down) || e.target.hasAttribute('data-close')) ov.remove(); });
  form.addEventListener('input', e => { if (e.target.dataset.files || e.target.dataset.image) return; collectForm(form); refreshCalc(form); });
  form.addEventListener('change', async e => {
    const t = e.target;
    if (t.dataset.files) { const fd = cfg.fields.find(x => x.n === t.dataset.files), maxBytes = fd && fd.maxBytes; if (maxBytes && Array.from(t.files || []).some(f => f.size > maxBytes)) { t.value = ''; toast((fd.l || 'Attachment') + ' files must be ' + Math.round(maxBytes / 1024 / 1024) + ' MB or smaller.', 'err'); return; } FS.files[t.dataset.files] = await readFiles(t.files, maxBytes); $('#fc-' + t.dataset.files, form).innerHTML = FS.files[t.dataset.files].map(a => '<span class="chip">' + esc(a.name) + '</span>').join(''); return; }
    if (t.dataset.image) { const f = t.files[0]; if (f) { FS.images[t.dataset.image] = await readImage(f); $('#fi-' + t.dataset.image, form).innerHTML = '<img class="img" style="max-width:220px" alt="" src="' + FS.images[t.dataset.image] + '">'; } return; }
    collectForm(form);
    const ln = t.dataset.ln;
    if (ln) {
      const tr = t.closest('tr'), box = t.closest('[data-lines]'), f = cfg.fields.find(x => x.n === box.dataset.lines), c = f.cols.find(x => x.n === ln), r = FS.rows[f.n][+tr.dataset.i];
      if (c.onChange) { c.onChange(r, FS.values, f); renderFormBody(form); }
      else refreshCalc(form);
      return;
    }
    const fld = cfg.fields.find(x => x.n === t.name);
    if (fld && fld.onChange) fld.onChange(FS.values, FS.rows);
    if (t.hasAttribute('data-reload') || (fld && fld.onChange)) renderFormBody(form); else refreshCalc(form);
  });
  form.addEventListener('click', e => {
    const a = e.target.closest('[data-ladd]'), rm = e.target.closest('[data-lrm]');
    if (a) { collectForm(form); const f = cfg.fields.find(x => x.n === a.dataset.ladd); FS.rows[f.n].push(f.blank ? f.blank() : {}); renderFormBody(form); }
    if (rm) { collectForm(form); const rows = FS.rows[rm.dataset.lrm]; rows.splice(+rm.dataset.i, 1); if (!rows.length) { const f = cfg.fields.find(x => x.n === rm.dataset.lrm); rows.push(f.blank ? f.blank() : {}); } renderFormBody(form); }
  });
  form.addEventListener('submit', e => {
    e.preventDefault(); const er = $('#ferr', form); er.hidden = true;
    try {
      const v = collectForm(form);
      for (const f of cfg.fields) {
        if (f.showIf && !f.showIf(v)) continue;
        if (f.req && f.t !== 'lines' && (v[f.n] === '' || v[f.n] == null)) throw new Error(f.l + ' is required');
        if (f.t === 'number' && v[f.n] !== '' && v[f.n] != null) { const n = Number(v[f.n]); if (!isFinite(n)) throw new Error(f.l + ' must be a number'); if (f.min != null && n < f.min) throw new Error(f.l + ' must be at least ' + f.min); if (f.max != null && n > f.max) throw new Error(f.l + ' must be at most ' + f.max); }
      }
      const done = () => { cfg.onSubmit && cfg.onSubmit(v); };
      const cf = typeof cfg.confirm === 'function' ? cfg.confirm(v) : cfg.confirm;
      if (cf) { confirmBox({ title: cf.title, msg: cf.msg, ok: cf.ok || 'Confirm', onOk: () => { done(); ov.remove(); } }); }
      else { done(); ov.remove(); }
    } catch (err) { er.hidden = false; er.textContent = err.message; er.scrollIntoView({ block: 'nearest' }); }
  });
  const first = $('input:not([disabled]),select:not([disabled])', form); if (first) first.focus();
  return ov;
}
function readFiles(list, maxBytes) {
  const limit = N(maxBytes) || 150 * 1024;
  return Promise.all(Array.prototype.slice.call(list || []).map(f => new Promise(res => {
    const o = { name: f.name, size: f.size, type: f.type };
    if (f.size > limit) return res(o);
    const r = new FileReader(); r.onload = () => { o.data = r.result; res(o); }; r.onerror = () => res(o); r.readAsDataURL(f);
  })));
}
function readImage(file, maxDim) {
  maxDim = maxDim || 640;
  return new Promise(res => {
    const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => { try { const k = Math.min(1, maxDim / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .62)); } catch (e) { res(r.result); } }; im.onerror = () => res(''); im.src = r.result; };
    r.onerror = () => res(''); r.readAsDataURL(file);
  });
}

/* ---------- charts (inline SVG) ---------- */
const PAL = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)'];
function niceMax(m) { if (m <= 0) return 10; const p = Math.pow(10, Math.floor(Math.log10(m))), f = m / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; }
function chartAxis(W, H, L, T, R, B, max, fmt) {
  let s = '';
  for (let i = 0; i <= 4; i++) { const y = T + (H - T - B) * (1 - i / 4); s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" stroke="var(--line)" stroke-width="1"/><text x="' + (L - 6) + '" y="' + (y + 3.5) + '" text-anchor="end">' + esc((fmt || (x => x))(max * i / 4)) + '</text>'; }
  return s;
}
function barChart(labels, series, o) {
  o = o || {}; const W = 640, H = 230, L = 46, T = 10, R = 8, B = 26, fmt = o.fmt || (v => v >= 1e5 ? (v / 1e5).toFixed(1) + 'L' : v >= 1e3 ? (v / 1e3).toFixed(1) + 'k' : Math.round(v));
  const max = niceMax(Math.max.apply(null, [0].concat.apply([], series.map(s => s.data)))), n = labels.length, gw = (W - L - R) / n, bw = Math.min(26, gw * .8 / series.length);
  let s = chartAxis(W, H, L, T, R, B, max, fmt);
  labels.forEach((lb, i) => {
    const x0 = L + gw * i + (gw - bw * series.length) / 2;
    series.forEach((se, j) => { const v = se.data[i] || 0, h = (H - T - B) * v / max; s += '<rect class="bar" style="animation-delay:' + (i * 0.04) + 's" x="' + (x0 + bw * j) + '" y="' + (H - B - h) + '" width="' + (bw - 1.5) + '" height="' + Math.max(0, h) + '" rx="2" fill="' + (se.color || PAL[j]) + '"><title>' + esc(se.name + ' · ' + lb + ': ' + (o.tip ? o.tip(v) : fmt(v))) + '</title></rect>'; });
    if (n <= 16 || i % Math.ceil(n / 12) === 0) s += '<text x="' + (L + gw * i + gw / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(lb) + '</text>';
  });
  return '<div class="chart"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.label || 'Bar chart') + '">' + s + '</svg>' + legend(series) + '</div>';
}
function lineChart(labels, series, o) {
  o = o || {}; const W = 640, H = 230, L = 46, T = 10, R = 12, B = 26, fmt = o.fmt || (v => v >= 1e5 ? (v / 1e5).toFixed(1) + 'L' : v >= 1e3 ? (v / 1e3).toFixed(1) + 'k' : Math.round(v));
  const max = niceMax(Math.max.apply(null, [0].concat.apply([], series.map(s => s.data)))), n = labels.length, step = (W - L - R) / Math.max(1, n - 1);
  let s = chartAxis(W, H, L, T, R, B, max, fmt);
  series.forEach((se, j) => {
    const col = se.color || PAL[j], pts = se.data.map((v, i) => [L + step * i, H - B - (H - T - B) * (v || 0) / max]);
    if (j === 0 && o.area !== false) s += '<path d="M' + pts[0][0] + ' ' + (H - B) + ' L' + pts.map(p => p.join(' ')).join(' L') + ' L' + pts[pts.length - 1][0] + ' ' + (H - B) + 'Z" fill="' + col + '" opacity=".12" class="area"/>';
    s += '<polyline class="ln" pathLength="1" fill="none" stroke="' + col + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" points="' + pts.map(p => p.join(',')).join(' ') + '"/>';
    pts.forEach((p, i) => { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i === pts.length - 1 ? 4 : 2.2) + '" fill="' + col + '"><title>' + esc(se.name + ' · ' + labels[i] + ': ' + fmt(se.data[i] || 0)) + '</title></circle>'; });
  });
  labels.forEach((lb, i) => { if (n <= 16 || i % Math.ceil(n / 12) === 0) s += '<text x="' + (L + step * i) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(lb) + '</text>'; });
  return '<div class="chart"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.label || 'Line chart') + '">' + s + '</svg>' + legend(series) + '</div>';
}
const legend = series => series.length > 1 ? '<div class="legend">' + series.map((s, j) => '<span><i style="background:' + (s.color || PAL[j]) + '"></i>' + esc(s.name) + '</span>').join('') + '</div>' : '';
const pbar = (v, max, cls) => '<div class="pbar ' + (cls || '') + '"><i style="width:' + Math.min(100, max > 0 ? v / max * 100 : 0) + '%"></i></div>';

/* ---------- downloads / exports ---------- */
async function saveFile(name, data, mime) {
  try {
    const dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null;
    if (dl) { await dl.save({ filename: name, data: data }); toast('Saved ' + name); return; }
  } catch (e) { if (e && e.code === 'declined') return; if (e && e.code && e.code !== 'unavailable') { toast('Download failed: ' + (e.message || e.code), 'err'); return; } }
  try { const b = data instanceof Blob ? data : new Blob([data], { type: mime || 'text/plain' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove(); toast('Downloaded ' + name); } catch (e) { toast('Download is not available in this view', 'err'); }
}
const csvEsc = v => { v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
function exportData(title, headers, rows, kind, meta) {
  const base = String(title).replace(/[^A-Za-z0-9 _-]/g, '').replace(/\s+/g, '_') + '_' + today();
  if (kind === 'pdf') return exportPDF(title, headers, rows, base, meta);
  if (kind === 'xlsx' && window.XLSX) {
    const wb = XLSX.utils.book_new(), aoa = [['SAI ENTERPRISES — ' + title], ['Generated ' + nowTs() + ' IST by ' + (ctx.user ? ctx.user.name : '')].concat(meta ? [meta] : []), [], headers].concat(rows.map(r => r.map(x => typeof x === 'string' && /^-?\d+(\.\d+)?$/.test(x) ? Number(x) : x)));
    const ws = XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = headers.map((h, i) => ({ wch: Math.min(40, Math.max(String(h).length, ...rows.slice(0, 50).map(r => String(r[i] == null ? '' : r[i]).length)) + 2) }));
    XLSX.utils.book_append_sheet(wb, ws, 'Report'.slice(0, 31));
    const out = XLSX.write(wb, { type: 'array', bookType: 'xlsx' }); return saveFile(base + '.xlsx', new Blob([out], { type: 'application/octet-stream' }));
  }
  const csv = '\ufeff' + [headers].concat(rows).map(r => r.map(csvEsc).join(',')).join('\r\n');
  return saveFile(base + '.csv', csv, 'text/csv');
}
function exportPDF(title, headers, rows, base, meta) {
  if (!(window.jspdf && window.jspdf.jsPDF)) { printHTML(title, '<h2>SAI ENTERPRISES</h2><h3>' + esc(title) + '</h3><table border="1" cellpadding="5" style="border-collapse:collapse;font-size:12px"><thead><tr>' + headers.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table>'); return; }
  const doc = new window.jspdf.jsPDF({ orientation: headers.length > 6 ? 'landscape' : 'portrait', unit: 'pt', format: 'a4' }), pw = doc.internal.pageSize.getWidth();
  const t = s => String(s == null ? '' : s).replace(/₹/g, 'Rs. ');
  doc.setFontSize(15); doc.text('SAI ENTERPRISES', 36, 40); doc.setFontSize(11); doc.text(t(title), 36, 58); doc.setFontSize(8); doc.setTextColor(110); doc.text('Generated ' + nowTs() + ' IST' + (ctx.user ? ' by ' + ctx.user.name : '') + (meta ? '  |  ' + t(meta) : ''), 36, 71);
  if (doc.autoTable) doc.autoTable({ startY: 82, head: [headers.map(t)], body: rows.map(r => r.map(t)), styles: { fontSize: 8, cellPadding: 3 }, headStyles: { fillColor: [43, 58, 150] }, margin: { left: 36, right: 36 }, didDrawPage: d => { doc.setFontSize(8); doc.text('Page ' + doc.internal.getNumberOfPages(), pw - 70, doc.internal.pageSize.getHeight() - 20); } });
  saveFile(base + '.pdf', doc.output('blob'));
}
function printHTML(title, html) {
  const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; document.body.appendChild(f);
  const d = f.contentWindow.document; d.open(); d.write('<!DOCTYPE html><title>' + esc(title) + '</title><style>body{font:13px system-ui,sans-serif;padding:24px;color:#111}th,td{text-align:left}</style>' + html); d.close();
  setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { toast('Printing is not available in this view. Download the PDF instead.', 'warn'); } setTimeout(() => f.remove(), 2000); }, 250);
}
/* document PDF (challan, PO, GRN, job card): meta = [[label,value]...], table = {head, body}, totals = [[label,value]] */
function docPDF(o) {
  const t = s => String(s == null ? '' : s).replace(/₹/g, 'Rs. ');
  if (!(window.jspdf && window.jspdf.jsPDF)) {
    printHTML(o.title, '<h2>SAI ENTERPRISES</h2><h3>' + esc(o.title) + ' — ' + esc(o.no) + '</h3><table cellpadding="4">' + o.meta.map(m => '<tr><td><b>' + esc(m[0]) + '</b></td><td>' + esc(m[1]) + '</td></tr>').join('') + '</table><br><table border="1" cellpadding="5" style="border-collapse:collapse;width:100%"><thead><tr>' + o.head.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' + o.body.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table>' + (o.totals || []).map(m => '<p><b>' + esc(m[0]) + ':</b> ' + esc(m[1]) + '</p>').join('') + '<br><br><p>Authorised signatory ______________________ &nbsp;&nbsp; Receiver ______________________</p>');
    return;
  }
  const doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' }), pw = doc.internal.pageSize.getWidth();
  doc.setFillColor(20, 28, 85); doc.rect(0, 0, pw, 62, 'F'); doc.setTextColor(255); doc.setFontSize(17); doc.text('SAI ENTERPRISES', 36, 30); doc.setFontSize(9); doc.text(t(o.title.toUpperCase()), 36, 48); doc.text(t(o.no), pw - 36, 38, { align: 'right' });
  doc.setTextColor(30); doc.setFontSize(9); let y = 86;
  for (let i = 0; i < o.meta.length; i += 2) { [0, 1].forEach(j => { const m = o.meta[i + j]; if (m) { doc.setTextColor(110); doc.text(t(m[0]), 36 + j * 270, y); doc.setTextColor(20); doc.text(t(m[1] || '-'), 36 + j * 270, y + 12); } }); y += 30; }
  doc.autoTable({ startY: y + 4, head: [o.head.map(t)], body: o.body.map(r => r.map(t)), styles: { fontSize: 9, cellPadding: 4 }, headStyles: { fillColor: [43, 58, 150] }, margin: { left: 36, right: 36 } });
  let fy = doc.lastAutoTable.finalY + 18; doc.setFontSize(10);
  (o.totals || []).forEach(m => { doc.setTextColor(20); doc.text(t(m[0]) + ': ' + t(m[1]), pw - 36, fy, { align: 'right' }); fy += 15; });
  doc.setFontSize(9); doc.setTextColor(90); doc.text('Authorised signatory', 36, fy + 60); doc.text('Receiver', pw - 120, fy + 60);
  saveFile(String(o.no).replace(/[^A-Za-z0-9-]/g, '_') + '.pdf', doc.output('blob'));
}

/* ---------- tabs helper ---------- */
const TABST = {};
function tabsHTML(key, tabs, def) {
  const cur = TABST[key] || def || tabs[0][0];
  return '<div class="tabs" role="tablist">' + tabs.map(t => '<button role="tab" class="' + (cur === t[0] ? 'on' : '') + '" data-act="tab" data-a="' + key + '" data-t="' + t[0] + '">' + esc(t[1]) + (t[2] ? '<span class="n">' + t[2] + '</span>' : '') + '</button>').join('') + '</div>';
}
const tabCur = (key, def) => TABST[key] || def;
ACT.tab = (key, el) => { TABST[key] = el.dataset.t; render(); };
const kv = pairs => '<div class="kv">' + pairs.map(p => '<div><small>' + esc(p[0]) + '</small><span>' + (p[2] ? p[1] : esc(p[1] == null || p[1] === '' ? '—' : p[1])) + '</span></div>').join('') + '</div>';
const kpi = (label, val, sub, cls, route) => '<div class="card kpi ' + (cls || '') + (route ? ' link' : '') + '"' + (route ? ' data-act="go" data-a="' + route + '"' : '') + '><small>' + esc(label) + '</small><b>' + val + '</b>' + (sub ? '<i>' + sub + '</i>' : '') + '</div>';
const pageHead = (title, sub, actions, crumb) => '<div class="crumbs">' + esc(crumb || '') + '</div><div class="pagehead"><div><h1>' + esc(title) + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div><div class="actions">' + (actions || '') + '</div></div>';
const btn = (act, a, label, cls, extra) => '<button class="btn ' + (cls || '') + '" data-act="' + act + '"' + (a != null ? ' data-a="' + esc(a) + '"' : '') + (extra || '') + '>' + label + '</button>';
const stepper = (steps, cur) => '<div class="steps">' + steps.map((s, i) => '<div class="st ' + (i < cur ? 'done' : i === cur ? 'cur' : '') + '">' + (i < cur ? '✓ ' : '') + esc(s) + '</div>').join('') + '</div>';

/* ---------- count-up animation for KPI numbers ---------- */
function animateCounts(root) {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$('.kpi b', root).forEach(el => {
    if (el.children.length) return;
    const t = el.textContent, m = t.match(/^(-?₹?)([\d,]+(?:\.\d+)?)(.*)$/); if (!m) return;
    const to = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length; if (!isFinite(to) || to === 0) return;
    const t0 = performance.now(), dur = 800;
    const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = m[1] + (to * e).toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + m[3]; if (k < 1) requestAnimationFrame(step); else el.textContent = t; };
    requestAnimationFrame(step);
  });
}

/* --- engine.js --- */
/* ===================== SAI ENTERPRISES ERP — data layer & business rules (v2) ===================== */
const DEFAULT_SO_TERMS = '1. Delivery will be made as per the delivery dates mentioned against each item.\n2. Goods are supplied as per the agreed specification and rate.\n3. Any shortage or damage must be reported within 3 days of delivery.\n4. Payment is due as per the payment terms of this order.\n5. Any dispute is subject to the local jurisdiction.';
const DEFAULT_PAYTERMS = ['Advance payment', 'Against delivery', '7 days', '15 days', '30 days', '45 days', '60 days'];
const MASTER_COLS = ['units', 'warehouses', 'departments', 'shifts', 'expenseCategories', 'paymentModes', 'machineTypes', 'maintTypes', 'returnReasons', 'cancelReasons', 'stockReasons', 'paymentTerms'];
const COLS = ['users', 'items', 'vendors', 'customers', 'machines', 'cashAccounts'].concat(MASTER_COLS, ['pos', 'receipts', 'preturns', 'sos', 'dispatches', 'sreturns', 'dentries', 'txns', 'manual', 'cashEntries', 'jobs', 'notifs', 'logs']);
const MODS = [
  ['dashboard', 'Dashboard', 'Main'],
  ['pdash', 'Purchase Dashboard', 'Purchase'], ['po', 'Purchase Orders', 'Purchase'], ['receiving', 'Material Receiving', 'Purchase'], ['preturn', 'Purchase Returns', 'Purchase'],
  ['sdash', 'Sales Dashboard', 'Sales'], ['so', 'Sales Orders', 'Sales'], ['dispatch', 'Dispatch', 'Sales'], ['sreturn', 'Sales Returns', 'Sales'],
  ['production', 'Daily Production Entry', 'Production'],
  ['invdash', 'Stock Dashboard', 'Inventory'], ['ledger', 'Stock Ledger', 'Inventory'], ['invtxn', 'Inventory Transactions', 'Inventory'],
  ['cashdash', 'Cash Dashboard', 'Petty Cash'], ['cashentry', 'Cash Entries', 'Petty Cash'],
  ['mdash', 'Maintenance Dashboard', 'Maintenance'], ['machines', 'Machines and Repairs', 'Maintenance'],
  ['reports', 'Dashboard Reports', 'System'], ['masters', 'Masters', 'System'], ['settings', 'Settings, Users and Roles', 'System']
];
const ACTIONS = [['view', 'View'], ['create', 'Add'], ['edit', 'Edit'], ['delete', 'Delete / Cancel'], ['approve', 'Approve'], ['export', 'Export']];
const BASE_ROLES = ['Super Admin', 'Management', 'Purchase Manager', 'Sales Manager', 'Production Manager', 'Store Manager', 'Accountant', 'Maintenance Manager', 'Operator'];
const LTR = { v: 'view', c: 'create', e: 'edit', d: 'delete', a: 'approve', x: 'export' };
const P = s => s.split('').map(c => LTR[c]);
function defaultPerms() {
  const r = {}; BASE_ROLES.forEach(x => r[x] = {});
  const set = (role, o) => Object.keys(o).forEach(m => r[role][m] = P(o[m]));
  MODS.forEach(m => r['Super Admin'][m[0]] = P('vcedax'));
  const all = 'vx', pur = { pdash: 'vx', po: 'vcedx', receiving: 'vcedx', preturn: 'vcedx', invdash: 'vx', ledger: 'vx', reports: 'vx', masters: 'vce', dashboard: 'v' };
  set('Management', { dashboard: all, pdash: all, po: all, receiving: all, preturn: all, sdash: all, so: all, dispatch: all, sreturn: all, production: all, invdash: all, ledger: all, invtxn: all, cashdash: all, cashentry: all, mdash: all, machines: all, reports: all, masters: 'v' });
  set('Purchase Manager', pur);
  set('Sales Manager', { dashboard: 'v', sdash: 'vx', so: 'vcedx', dispatch: 'vcedx', sreturn: 'vcedx', invdash: 'vx', ledger: 'vx', reports: 'vx', masters: 'vce' });
  set('Production Manager', { dashboard: 'v', production: 'vcedx', invdash: 'vx', ledger: 'vx', reports: 'vx', masters: 'v' });
  set('Store Manager', { dashboard: 'v', pdash: 'v', po: 'v', receiving: 'vcedx', preturn: 'vcedx', dispatch: 'vcedx', invdash: 'vx', ledger: 'vx', invtxn: 'vcedx', reports: 'vx', masters: 'vce' });
  set('Accountant', { dashboard: 'v', pdash: 'vx', sdash: 'vx', cashdash: 'vx', cashentry: 'vcedx', reports: 'vx', masters: 'v' });
  set('Maintenance Manager', { dashboard: 'v', mdash: 'vx', machines: 'vcedx', invdash: 'v', ledger: 'v', reports: 'vx', masters: 'vce' });
  set('Operator', { production: 'vc' });
  return r;
}
const DEFAULT_TERMS = '1. Supply the material as per the quantity, rate and delivery date given above.\n2. Material must match the agreed specification. Rejected material will be returned at your cost.\n3. Send the invoice and delivery challan along with every consignment.\n4. Payment will be made as per the payment terms after receipt and verification of material.\n5. Any dispute is subject to the local jurisdiction.';
let DB = null;
const blankDB = () => {
  const d = { v: 2, seq: {}, keys: {}, balances: {}, roles: BASE_ROLES.slice(), perms: defaultPerms(), seeded: false,
    settings: { company: 'SAI ENTERPRISES', address: '', gst: '', phone: '', allowNegativeStock: false, allowNegativeCash: false, receiptTolerance: 5, email: '', poTerms: DEFAULT_TERMS, soTerms: DEFAULT_SO_TERMS } };
  COLS.forEach(c => d[c] = []); return d;
};
function dbLoad() { try { const s = localStorage.getItem(APP_KEY); if (s) { const d = JSON.parse(s); if (d && d.v === 2) { (d.cashEntries || []).forEach(e => { if (e.status === 'Pending Approval' || e.status === 'Rejected') e.status = e.status === 'Rejected' ? 'Cancelled' : 'Posted'; }); delete d.approvals; (d.pos || []).concat(d.sos || []).forEach(o => { const closed = o.status === 'Cancelled' || o.status === 'Short Closed'; (o.items || []).forEach(l => { if (l.cancelled == null) l.cancelled = closed ? Math.max(0, Math.round((l.qty - (l.received != null ? l.received : l.dispatched || 0)) * 1000) / 1000) : 0; if (l.exp == null) l.exp = o.expected || ''; }); }); if (d.settings) { delete d.settings.expenseLimit; if (d.settings.poTerms === undefined) d.settings.poTerms = DEFAULT_TERMS; if (d.settings.email === undefined) d.settings.email = ''; if (d.settings.soTerms === undefined) d.settings.soTerms = DEFAULT_SO_TERMS; } const b = blankDB(); Object.keys(b).forEach(k => { if (d[k] === undefined) d[k] = b[k]; }); if (!d.paymentTerms.length) d.paymentTerms = DEFAULT_PAYTERMS.map(n => ({ id: uid(), active: true, name: n })); return d; } } } catch (e) { } return null; }
function save() { try { localStorage.setItem(APP_KEY, JSON.stringify(DB)); } catch (e) { if (!save.warned) { save.warned = true; console.warn('Storage unavailable', e); } } }
function tx(fn) { const snap = JSON.stringify(DB); try { const r = fn(); save(); return r; } catch (e) { DB = JSON.parse(snap); throw e; } }
const byId = (col, id) => DB[col].find(x => x.id === id);
const nm = (col, id, k) => { const x = byId(col, id); return x ? x[k || 'name'] : '—'; };
const mid = (col, name) => { const x = DB[col].find(r => r.name === name || r.code === name); return x ? x.id : ''; };
const itemLbl = id => { const i = byId('items', id); return i ? i.code + ' · ' + i.name : '—'; };
const unitOf = id => { const i = byId('items', id); return i ? nm('units', i.unit) : ''; };
const meName = () => ctx.user ? ctx.user.name : 'System';
const rolePerms = role => DB.perms[role] || {};
const effPerms = u => (u.custom && u.perms) ? u.perms : rolePerms(u.role);
const can = (mod, act) => { const u = ctx.user; if (!u) return false; if (u.role === 'Super Admin') return true; const p = effPerms(u); return !!(p && p[mod] && p[mod].indexOf(act) >= 0); };
function need(mod, act) { if (!can(mod, act)) throw new Error('You do not have permission to ' + (act === 'delete' ? 'delete or cancel' : act) + ' here. Ask the admin to change your access in Settings.'); }
const reasonText = (v, col) => { const r = v.reason ? nm(col || 'cancelReasons', v.reason) : ''; if (!r) throw new Error('Select a reason'); return r + (String(v.note || '').trim() ? ' — ' + String(v.note).trim() : ''); };

/* ---------- numbering, audit, notifications ---------- */
function docNo(prefix, date, plain) {
  const fy = plain ? '' : fyOf(date || today()), k = prefix + fy;
  DB.seq[k] = (DB.seq[k] || 0) + 1;
  return prefix + '-' + (fy ? fy + '-' : '') + String(DB.seq[k]).padStart(plain ? 6 : 4, '0');
}
function log(action, module, ref, detail) {
  DB.logs.unshift({ id: uid(), ts: nowTs(), user: meName(), role: ctx.user ? ctx.user.role : '', action, module, ref: ref || '', detail: detail || '' });
  if (DB.logs.length > 2500) DB.logs.length = 2500;
}
function notify(msg, level, route) { DB.notifs.unshift({ id: uid(), ts: nowTs(), msg, level: level || 'info', route: route || '', by: meName() }); if (DB.notifs.length > 100) DB.notifs.length = 100; }
function cleanLines(rows, o) {
  o = o || {}; const seen = {}, out = [];
  (rows || []).forEach(r => {
    if (!r.item && !N(r.qty)) return;
    if (!r.item) throw new Error('Choose an item on every line');
    const q = r3(N(r.qty)); if (!(q > 0)) throw new Error(itemLbl(r.item) + ': quantity must be above zero');
    const k = r.item + '|' + (o.byWh ? r.wh : ''); if (seen[k]) throw new Error(itemLbl(r.item) + ' appears twice. Combine it into one line.'); seen[k] = 1;
    out.push(Object.assign({}, r, { item: r.item, qty: q, rate: N(r.rate), taxPct: N(r.taxPct) }));
  });
  if (!out.length) throw new Error('Add at least one item line');
  return out;
}

/* ---------- inventory ledger ---------- */
const bal = (item, wh) => r3(DB.balances[item + '|' + wh] || 0);
const onHand = (item, wh) => { let s = 0; for (const k in DB.balances) { const p = k.split('|'); if (p[0] === item && (!wh || p[1] === wh)) s += DB.balances[k]; } return r3(s); };
function postTxn(o) {
  const qi = r3(N(o.qtyIn)), qo = r3(N(o.qtyOut));
  const it = byId('items', o.item); if (!it) throw new Error('Item is required for a stock transaction');
  if (!o.wh || !byId('warehouses', o.wh)) throw new Error('Warehouse is required for a stock transaction');
  if (qi < 0 || qo < 0 || (qi > 0) === (qo > 0)) throw new Error('A stock transaction needs exactly one of IN or OUT quantity above zero');
  if (o.refKey && DB.keys[o.refKey]) throw new Error('Duplicate posting blocked (' + o.refKey + ' is already in the ledger)');
  const key = o.item + '|' + o.wh, cur = DB.balances[key] || 0, nb = r3(cur + qi - qo);
  if (nb < 0 && !DB.settings.allowNegativeStock) throw new Error('Not enough stock of ' + it.code + ' in ' + nm('warehouses', o.wh) + ': available ' + qty(cur) + ' ' + unitOf(it.id) + ', needed ' + qty(qo));
  const t = { id: docNo('TXN', null, true), date: o.date || today(), ts: nowTs(), item: o.item, wh: o.wh, type: o.type, source: o.source || 'Manual', refModule: o.refModule || '', refNo: o.refNo || '', refKey: o.refKey || '', qtyIn: qi, qtyOut: qo, balance: nb, user: meName(), remarks: o.remarks || '', reversalOf: o.reversalOf || '' };
  DB.txns.push(t); DB.balances[key] = nb; if (o.refKey) DB.keys[o.refKey] = t.id;
  return t;
}
function reverseTxn(id, reason) {
  const t = DB.txns.find(x => x.id === id);
  if (!t) throw new Error('Transaction not found');
  if (t.reversedBy || t.reversalOf) throw new Error(t.id + ' is already reversed or is itself a reversal');
  const n = postTxn({ date: today(), item: t.item, wh: t.wh, type: 'Reversal', source: t.source, refModule: t.refModule, refNo: t.refNo, refKey: 'REV:' + t.id, qtyIn: t.qtyOut, qtyOut: t.qtyIn, remarks: 'Reversal of ' + t.id + ': ' + reason, reversalOf: t.id });
  t.reversedBy = n.id; return n;
}
const reverseByRef = (mod, no, reason) => DB.txns.filter(t => t.refModule === mod && t.refNo === no && !t.reversedBy && !t.reversalOf).reverse().forEach(t => reverseTxn(t.id, reason));
function wacCost(itemId, addQty, rate) {
  const it = byId('items', itemId), have = Math.max(0, onHand(itemId));
  if (addQty > 0 && rate > 0) it.cost = r2((have * N(it.cost) + addQty * rate) / (have + addQty));
}
const stockValue = wh => DB.items.reduce((s, i) => s + (wh ? bal(i.id, wh) : onHand(i.id)) * N(i.cost), 0);
const liveStockTxn = t => !t.reversedBy && !t.reversalOf;
const openingStockQty = item => r3(DB.txns.filter(t => t.item === item && t.refModule === 'Manual' && t.type === 'Adjustment' && /^(?:Opening stock|Opening balance)(?:\s|$)/i.test(t.remarks || '') && liveStockTxn(t)).reduce((s, t) => s + t.qtyIn - t.qtyOut, 0));
const purchaseQty = item => r3(DB.txns.filter(t => t.item === item && liveStockTxn(t) && (t.source === 'Purchase' || t.type === 'Manual Purchase')).reduce((s, t) => s + t.qtyIn - t.qtyOut, 0));
const salesQty = item => r3(DB.txns.filter(t => t.item === item && liveStockTxn(t) && (t.source === 'Sales' || t.type === 'Manual Sales')).reduce((s, t) => s + t.qtyOut - t.qtyIn, 0));
const invTxns = item => DB.txns.filter(t => t.item === item && liveStockTxn(t));
const invTxnQty = (item, pred, direction) => r3(invTxns(item).filter(pred).reduce((s, t) => s + (direction === 'net' ? t.qtyIn - t.qtyOut : direction === 'in' ? t.qtyIn : t.qtyOut), 0));
const invMetrics = item => {
  const txns = invTxns(item), start = new Date(today() + 'T00:00:00'); start.setDate(start.getDate() - 30); const from = start.toISOString().slice(0, 10);
  const consumed = txns.filter(t => t.date >= from && (t.type === 'Dispatch' || t.type === 'Sales Return' || t.type === 'Manual Sales' || t.type === 'Production Consumption' || t.type === 'Manual Consumption')).reduce((s, t) => s + (t.type === 'Sales Return' ? -t.qtyIn : t.qtyOut), 0);
  const isOpening = t => t.type === 'Adjustment' && /^(?:Opening stock|Opening balance)(?:\s|$)/i.test(t.remarks || '');
  const opening = invTxnQty(item, isOpening, 'net');
  const adjustment = invTxnQty(item, t => t.type === 'Adjustment' && !isOpening(t), 'net');
  const pending = r3(DB.pos.reduce((s, p) => s + (['Open', 'Partial'].includes(p.status) ? p.items.filter(l => l.item === item).reduce((a, l) => a + pendQ(l, l.received), 0) : 0), 0));
  const received = invTxnQty(item, t => t.type === 'Purchase Receipt' && t.source === 'Purchase', 'in');
  const returned = invTxnQty(item, t => t.type === 'Purchase Return' && t.source === 'Purchase', 'out');
  const prodUse = invTxnQty(item, t => t.type === 'Production Consumption', 'out');
  const manualIn = invTxnQty(item, t => t.source === 'Manual' && t.type !== 'Adjustment' && t.type !== 'Transfer In' && t.type !== 'Transfer Out' && t.qtyIn > 0, 'in');
  const manualOut = invTxnQty(item, t => t.source === 'Manual' && t.type !== 'Adjustment' && t.type !== 'Transfer In' && t.type !== 'Transfer Out' && t.type !== 'Manual Consumption' && t.qtyOut > 0, 'out') + invTxnQty(item, t => t.type === 'Manual Consumption', 'out');
  return { opening, adc: r3(Math.max(0, consumed) / 30), pending, inTransit: 0, received, returned, prodUse, manualIn, manualOut, adjustment, closing: onHand(item), rate: N((byId('items', item) || {}).cost), value: r2(onHand(item) * N((byId('items', item) || {}).cost)) };
};
const lowItems = wh => DB.items.filter(i => i.active !== false && N(i.min) > 0 && (wh ? bal(i.id, wh) : onHand(i.id)) < N(i.min));
const stockStatus = i => { const q = onHand(i.id); return q <= 0 ? 'Out of Stock' : N(i.min) > 0 && q < N(i.min) ? 'Low Stock' : N(i.maxLevel) > 0 && q > N(i.maxLevel) ? 'Overstock' : 'In Stock'; };

/* ---------- purchase ---------- */
const CLOSED = ['Cancelled', 'Short Closed'];
/* pending = ordered - cancelled - done; cancel is quantity-wise so a line can be partly cancelled */
const pendQ = (l, done) => Math.max(0, r3(l.qty - N(l.cancelled) - N(done)));
const lineExp = items => (items || []).map(l => l.exp).filter(Boolean).sort()[0] || '';
function poStats(p) {
  let o = 0, r = 0, t = 0, v = 0, rv = 0, pv = 0, tv = 0, pend = 0, cx = 0, cv = 0;
  p.items.forEach(l => { const rate = N(l.rate) * (1 + N(l.taxPct) / 100), pl = pendQ(l, l.received); o += l.qty; r += l.received; t += l.returned; v += l.qty * rate; rv += l.received * rate; pv += pl * rate; tv += l.returned * rate; pend += pl; cx += N(l.cancelled); cv += N(l.cancelled) * rate; });
  return { ordered: r3(o), received: r3(r), returned: r3(t), pending: r3(pend), cancelled: r3(cx), value: r2(v), recvValue: r2(rv), pendValue: r2(pv), retValue: r2(tv), cancelValue: r2(cv) };
}
function refreshPO(p) {
  const rec = p.items.reduce((s, l) => s + l.received, 0), cx = p.items.reduce((s, l) => s + N(l.cancelled), 0), open = p.items.some(l => pendQ(l, l.received) > 1e-9);
  p.status = open ? (rec <= 0 ? 'Open' : 'Partial') : cx > 0 ? (rec <= 0 ? 'Cancelled' : 'Short Closed') : 'Completed';
}
function savePO(v, id) {
  return tx(() => {
    need('po', id ? 'edit' : 'create');
    if (!v.vendor || !byId('vendors', v.vendor)) throw new Error('Select a vendor');
    v.date = v.date || today();
    (v.items || []).forEach(l => { if (l.exp && l.exp < v.date) throw new Error(itemLbl(l.item) + ': delivery date cannot be before the PO date'); });
    if (v.wh && !byId('warehouses', v.wh)) throw new Error('Select a valid delivery warehouse');
    const lines = cleanLines(v.items); let p;
    if (id) {
      p = byId('pos', id); if (['Open', 'Partial'].indexOf(p.status) < 0) throw new Error('Only open purchase orders can be edited');
      p.items.forEach(old => { if (old.received > 0 || old.returned > 0 || N(old.cancelled) > 0) { const nl = lines.find(l => l.item === old.item); if (!nl) throw new Error('Cannot remove ' + itemLbl(old.item) + ': material is already received'); if (nl.qty < r3(old.received + N(old.cancelled))) throw new Error(itemLbl(old.item) + ': quantity cannot be less than the ' + qty(old.received + N(old.cancelled)) + ' already received or cancelled'); } });
      lines.forEach(l => { const o = p.items.find(x => x.item === l.item); l.received = o ? o.received : 0; l.returned = o ? o.returned : 0; l.cancelled = o ? N(o.cancelled) : 0; });
    } else { p = { id: uid(), no: docNo('PO', v.date), createdBy: meName(), createdAt: nowTs(), status: 'Open' }; lines.forEach(l => { l.received = 0; l.returned = 0; l.cancelled = 0; }); DB.pos.unshift(p); }
    Object.assign(p, { date: v.date, vendor: v.vendor, expected: lineExp(lines), remarks: String(v.remarks || '').trim(), wh: v.wh || '', payTerms: String(v.payTerms || '').trim(), terms: String(v.terms == null ? DB.settings.poTerms : v.terms).trim(), items: lines.map(l => ({ item: l.item, desc: String(l.desc || '').trim(), exp: l.exp || '', qty: l.qty, rate: l.rate, taxPct: l.taxPct, received: l.received, returned: l.returned, cancelled: l.cancelled })) });
    p.total = poStats(p).value; refreshPO(p);
    log(id ? 'Updated' : 'Created', 'Purchase Order', p.no, nm('vendors', p.vendor) + ' · ' + inr(p.total)); return p;
  });
}
function cancelPO(id, v) {
  return tx(() => {
    need('po', 'delete'); const p = byId('pos', id), why = reasonText(v);
    if (['Open', 'Partial'].indexOf(p.status) < 0) throw new Error('This PO is already ' + p.status.toLowerCase());
    const lines = (v.lines || []).map(l => ({ item: l.item, qty: r3(N(l.now)) })).filter(l => l.qty > 0);
    if (!lines.length) throw new Error('Enter the quantity to cancel for at least one item');
    lines.forEach(l => { const pl = p.items.find(x => x.item === l.item); if (!pl) throw new Error('Item is not on this PO'); const pend = pendQ(pl, pl.received); if (l.qty > pend + 1e-9) throw new Error(itemLbl(l.item) + ': you can cancel at most the pending ' + qty(pend)); pl.cancelled = r3(N(pl.cancelled) + l.qty); });
    (p.cancels = p.cancels || []).push({ date: today(), ts: nowTs(), by: meName(), reason: why, lines }); p.cancelReason = why; p.cancelledBy = meName(); p.cancelledAt = nowTs();
    refreshPO(p); p.total = p.total || poStats(p).value;
    log(p.status === 'Open' || p.status === 'Partial' ? 'Part cancelled' : p.status, 'Purchase Order', p.no, why + ' · ' + qty(lines.reduce((a, l) => a + l.qty, 0)) + ' qty'); return p;
  });
}
function cleanTransport(v) {
  if (v.tr !== 'Yes') return { yes: false };
  const amt = r2(N(v.trAmt)); if (!(amt > 0)) throw new Error('Enter the transport charges amount, or choose No');
  return { yes: true, amount: amt, bilty: String(v.bilty || '').trim(), img: v.biltyImg || '' };
}
function saveReceipt(v) {
  return tx(() => {
    need('receiving', 'create');
    const p = byId('pos', v.po); if (!p) throw new Error('Purchase order not found');
    if (['Open', 'Partial'].indexOf(p.status) < 0) throw new Error('PO ' + p.no + ' is ' + p.status.toLowerCase() + ' and cannot receive material');
    if (!v.date) throw new Error('Receiving date is required');
    if (!String(v.challan || '').trim()) throw new Error('Challan / invoice number is required');
    if (!v.wh) throw new Error('Select the warehouse where material is stored');
    const lines = (v.lines || []).map(l => ({ item: l.item, qty: r3(N(l.now)) })).filter(l => l.qty > 0);
    if (!lines.length) throw new Error('Enter the received quantity for at least one item');
    const tol = N(DB.settings.receiptTolerance) / 100;
    const r = { id: uid(), no: docNo('GRN', v.date), date: v.date, po: p.id, poNo: p.no, vendor: p.vendor, wh: v.wh, challan: String(v.challan).trim(), vehicle: String(v.vehicle || '').trim(), remarks: String(v.remarks || '').trim(), att: v.att || [], transport: cleanTransport(v), lines, status: 'Posted', createdBy: meName(), createdAt: nowTs() };
    lines.forEach(l => {
      const pl = p.items.find(x => x.item === l.item); if (!pl) throw new Error('Item is not on this PO');
      if (l.qty > r3((pl.qty - N(pl.cancelled)) * (1 + tol) - pl.received) + 1e-9) throw new Error(itemLbl(l.item) + ': receiving ' + qty(l.qty) + ' is more than the pending ' + qty(pendQ(pl, pl.received)) + (tol ? ' (allowed tolerance ' + DB.settings.receiptTolerance + '%)' : ''));
      l.rate = pl.rate; wacCost(l.item, l.qty, pl.rate);
      postTxn({ date: v.date, item: l.item, wh: v.wh, type: 'Purchase Receipt', source: 'Purchase', refModule: 'Receipt', refNo: r.no, refKey: 'GRN:' + r.no + ':' + l.item, qtyIn: l.qty, remarks: p.no + ' · ' + nm('vendors', p.vendor) });
      pl.received = r3(pl.received + l.qty);
    });
    DB.receipts.unshift(r); refreshPO(p); log('Received', 'Material Receiving', r.no, p.no + ' · ' + lines.length + ' item(s)'); return r;
  });
}
function cancelReceipt(id, v) {
  return tx(() => {
    need('receiving', 'delete'); const r = byId('receipts', id), why = reasonText(v);
    if (r.status !== 'Posted') throw new Error('This receipt is already ' + r.status.toLowerCase());
    const p = byId('pos', r.po);
    r.lines.forEach(l => { const pl = p.items.find(x => x.item === l.item); if (pl && r3(pl.received - l.qty) < pl.returned - 1e-9) throw new Error(itemLbl(l.item) + ': cancel the purchase return first, because returned quantity would exceed received quantity'); });
    reverseByRef('Receipt', r.no, why);
    r.lines.forEach(l => { const pl = p.items.find(x => x.item === l.item); if (pl) pl.received = r3(pl.received - l.qty); });
    r.status = 'Cancelled'; r.cancelReason = why; r.cancelledBy = meName(); refreshPO(p); log('Cancelled', 'Material Receiving', r.no, why); return r;
  });
}
function savePurchaseReturn(v) {
  return tx(() => {
    need('preturn', 'create');
    const p = byId('pos', v.po); if (!p) throw new Error('Select the purchase order');
    if (!v.date) throw new Error('Return date is required'); if (!v.wh) throw new Error('Select the warehouse the material goes out from');
    const why = reasonText(v, 'returnReasons');
    const lines = (v.lines || []).map(l => ({ item: l.item, qty: r3(N(l.now)) })).filter(l => l.qty > 0);
    if (!lines.length) throw new Error('Enter the return quantity for at least one item');
    const r = { id: uid(), no: docNo('PRN', v.date), date: v.date, po: p.id, poNo: p.no, vendor: p.vendor, wh: v.wh, reason: why, remarks: String(v.remarks || '').trim(), lines, status: 'Posted', createdBy: meName(), createdAt: nowTs() };
    lines.forEach(l => {
      const pl = p.items.find(x => x.item === l.item); if (!pl) throw new Error('Item is not on this PO');
      if (l.qty > r3(pl.received - pl.returned) + 1e-9) throw new Error(itemLbl(l.item) + ': you can return at most ' + qty(pl.received - pl.returned));
      l.rate = pl.rate;
      postTxn({ date: v.date, item: l.item, wh: v.wh, type: 'Purchase Return', source: 'Purchase', refModule: 'PReturn', refNo: r.no, refKey: 'PRN:' + r.no + ':' + l.item, qtyOut: l.qty, remarks: p.no + ' · ' + why });
      pl.returned = r3(pl.returned + l.qty);
    });
    DB.preturns.unshift(r); log('Returned', 'Purchase Return', r.no, p.no); return r;
  });
}
function cancelPurchaseReturn(id, v) {
  return tx(() => {
    need('preturn', 'delete'); const r = byId('preturns', id), why = reasonText(v);
    if (r.status !== 'Posted') throw new Error('This return is already ' + r.status.toLowerCase());
    reverseByRef('PReturn', r.no, why); const p = byId('pos', r.po);
    r.lines.forEach(l => { const pl = p.items.find(x => x.item === l.item); if (pl) pl.returned = r3(pl.returned - l.qty); });
    r.status = 'Cancelled'; r.cancelReason = why; log('Cancelled', 'Purchase Return', r.no, why); return r;
  });
}

/* ---------- sales ---------- */
function soStats(s) {
  let o = 0, d = 0, t = 0, v = 0, dv = 0, pv = 0, tv = 0, pend = 0, cx = 0, cv = 0;
  s.items.forEach(l => { const rate = N(l.rate) * (1 + N(l.taxPct) / 100), pl = pendQ(l, l.dispatched); o += l.qty; d += l.dispatched; t += l.returned; v += l.qty * rate; dv += l.dispatched * rate; pv += pl * rate; tv += l.returned * rate; pend += pl; cx += N(l.cancelled); cv += N(l.cancelled) * rate; });
  return { ordered: r3(o), dispatched: r3(d), returned: r3(t), pending: r3(pend), cancelled: r3(cx), value: r2(v), dispValue: r2(dv), pendValue: r2(pv), retValue: r2(tv), cancelValue: r2(cv) };
}
function refreshSO(s) {
  const d = s.items.reduce((a, l) => a + l.dispatched, 0), cx = s.items.reduce((a, l) => a + N(l.cancelled), 0), open = s.items.some(l => pendQ(l, l.dispatched) > 1e-9);
  s.status = open ? (d <= 0 ? 'Open' : 'Partial') : cx > 0 ? (d <= 0 ? 'Cancelled' : 'Short Closed') : 'Completed';
}
function saveSO(v, id) {
  return tx(() => {
    need('so', id ? 'edit' : 'create');
    if (!v.customer || !byId('customers', v.customer)) throw new Error('Select a customer');
    v.date = v.date || today();
    (v.items || []).forEach(l => { if (l.exp && l.exp < v.date) throw new Error(itemLbl(l.item) + ': delivery date cannot be before the order date'); });
    const lines = cleanLines(v.items); let s;
    if (id) {
      s = byId('sos', id); if (['Open', 'Partial'].indexOf(s.status) < 0) throw new Error('Only open sales orders can be edited');
      s.items.forEach(old => { if (old.dispatched > 0 || old.returned > 0 || N(old.cancelled) > 0) { const nl = lines.find(l => l.item === old.item); if (!nl) throw new Error('Cannot remove ' + itemLbl(old.item) + ': it is already dispatched'); if (nl.qty < r3(old.dispatched + N(old.cancelled))) throw new Error(itemLbl(old.item) + ': quantity cannot be less than the ' + qty(old.dispatched) + ' already dispatched or cancelled'); } });
      lines.forEach(l => { const o = s.items.find(x => x.item === l.item); l.dispatched = o ? o.dispatched : 0; l.returned = o ? o.returned : 0; l.cancelled = o ? N(o.cancelled) : 0; });
    } else { s = { id: uid(), no: docNo('SO', v.date), createdBy: meName(), createdAt: nowTs(), status: 'Open' }; lines.forEach(l => { l.dispatched = 0; l.returned = 0; l.cancelled = 0; }); DB.sos.unshift(s); }
    Object.assign(s, { date: v.date, customer: v.customer, custPo: String(v.custPo || '').trim(), att: v.att || s.att || [], expected: lineExp(lines), payTerms: String(v.payTerms || '').trim(), terms: String(v.terms == null ? (s.terms || DB.settings.soTerms) : v.terms).trim(), remarks: String(v.remarks || '').trim(), items: lines.map(l => ({ item: l.item, exp: l.exp || '', qty: l.qty, rate: l.rate, taxPct: l.taxPct, dispatched: l.dispatched, returned: l.returned, cancelled: l.cancelled })) });
    s.total = soStats(s).value; refreshSO(s);
    log(id ? 'Updated' : 'Created', 'Sales Order', s.no, nm('customers', s.customer) + ' · ' + inr(s.total)); return s;
  });
}
function cancelSO(id, v) {
  return tx(() => {
    need('so', 'delete'); const o = byId('sos', id), why = reasonText(v);
    if (['Open', 'Partial'].indexOf(o.status) < 0) throw new Error('This order is already ' + o.status.toLowerCase());
    const lines = (v.lines || []).map(l => ({ item: l.item, qty: r3(N(l.now)) })).filter(l => l.qty > 0);
    if (!lines.length) throw new Error('Enter the quantity to cancel for at least one item');
    lines.forEach(l => { const sl = o.items.find(x => x.item === l.item); if (!sl) throw new Error('Item is not on this order'); const pend = pendQ(sl, sl.dispatched); if (l.qty > pend + 1e-9) throw new Error(itemLbl(l.item) + ': you can cancel at most the pending ' + qty(pend)); sl.cancelled = r3(N(sl.cancelled) + l.qty); });
    (o.cancels = o.cancels || []).push({ date: today(), ts: nowTs(), by: meName(), reason: why, lines }); o.cancelReason = why; o.cancelledBy = meName(); o.cancelledAt = nowTs();
    refreshSO(o); log(o.status === 'Open' || o.status === 'Partial' ? 'Part cancelled' : o.status, 'Sales Order', o.no, why + ' · ' + qty(lines.reduce((a, l) => a + l.qty, 0)) + ' qty'); return o;
  });
}
function saveDispatch(v) {
  return tx(() => {
    need('dispatch', 'create');
    const s = byId('sos', v.so); if (!s) throw new Error('Sales order not found');
    if (['Open', 'Partial'].indexOf(s.status) < 0) throw new Error('Order ' + s.no + ' is ' + s.status.toLowerCase() + ' and cannot be dispatched');
    if (!v.date) throw new Error('Dispatch date is required'); if (!v.wh) throw new Error('Select the warehouse material is dispatched from');
    if (!String(v.vehicle || '').trim()) throw new Error('Vehicle number is required');
    const lines = (v.lines || []).map(l => ({ item: l.item, qty: r3(N(l.now)) })).filter(l => l.qty > 0);
    if (!lines.length) throw new Error('Enter the dispatch quantity for at least one item');
    const d = { id: uid(), no: docNo('DSP', v.date), date: v.date, so: s.id, soNo: s.no, customer: s.customer, wh: v.wh, vehicle: String(v.vehicle).trim(), transporter: String(v.transporter || '').trim(), challan: String(v.challan || '').trim(), remarks: String(v.remarks || '').trim(), att: v.att || [], transport: cleanTransport(v), lines, status: 'Posted', createdBy: meName(), createdAt: nowTs() };
    lines.forEach(l => {
      const sl = s.items.find(x => x.item === l.item); if (!sl) throw new Error('Item is not on this order');
      if (l.qty > pendQ(sl, sl.dispatched) + 1e-9) throw new Error(itemLbl(l.item) + ': dispatching ' + qty(l.qty) + ' is more than the pending ' + qty(pendQ(sl, sl.dispatched)));
      l.rate = sl.rate;
      postTxn({ date: v.date, item: l.item, wh: v.wh, type: 'Dispatch', source: 'Sales', refModule: 'Dispatch', refNo: d.no, refKey: 'DSP:' + d.no + ':' + l.item, qtyOut: l.qty, remarks: s.no + ' · ' + nm('customers', s.customer) });
      sl.dispatched = r3(sl.dispatched + l.qty);
    });
    DB.dispatches.unshift(d); refreshSO(s); log('Dispatched', 'Dispatch', d.no, s.no + ' · ' + d.vehicle); return d;
  });
}
function cancelDispatch(id, v) {
  return tx(() => {
    need('dispatch', 'delete'); const d = byId('dispatches', id), why = reasonText(v);
    if (d.status !== 'Posted') throw new Error('This dispatch is already ' + d.status.toLowerCase());
    const s = byId('sos', d.so);
    d.lines.forEach(l => { const sl = s.items.find(x => x.item === l.item); if (sl && r3(sl.dispatched - l.qty) < sl.returned - 1e-9) throw new Error(itemLbl(l.item) + ': cancel the sales return first'); });
    reverseByRef('Dispatch', d.no, why);
    d.lines.forEach(l => { const sl = s.items.find(x => x.item === l.item); if (sl) sl.dispatched = r3(sl.dispatched - l.qty); });
    d.status = 'Cancelled'; d.cancelReason = why; refreshSO(s); log('Cancelled', 'Dispatch', d.no, why); return d;
  });
}
function saveSalesReturn(v) {
  return tx(() => {
    need('sreturn', 'create');
    const s = byId('sos', v.so); if (!s) throw new Error('Select the sales order');
    if (!v.date) throw new Error('Return date is required'); if (!v.wh) throw new Error('Select the warehouse the returned goods are kept in');
    const why = reasonText(v, 'returnReasons');
    const lines = (v.lines || []).map(l => ({ item: l.item, qty: r3(N(l.now)) })).filter(l => l.qty > 0);
    if (!lines.length) throw new Error('Enter the return quantity for at least one item');
    const r = { id: uid(), no: docNo('SRN', v.date), date: v.date, so: s.id, soNo: s.no, customer: s.customer, wh: v.wh, reason: why, remarks: String(v.remarks || '').trim(), lines, status: 'Posted', createdBy: meName(), createdAt: nowTs() };
    lines.forEach(l => {
      const sl = s.items.find(x => x.item === l.item); if (!sl) throw new Error('Item is not on this order');
      if (l.qty > r3(sl.dispatched - sl.returned) + 1e-9) throw new Error(itemLbl(l.item) + ': customer can return at most ' + qty(sl.dispatched - sl.returned));
      l.rate = sl.rate;
      postTxn({ date: v.date, item: l.item, wh: v.wh, type: 'Sales Return', source: 'Sales', refModule: 'SReturn', refNo: r.no, refKey: 'SRN:' + r.no + ':' + l.item, qtyIn: l.qty, remarks: s.no + ' · ' + why });
      sl.returned = r3(sl.returned + l.qty);
    });
    DB.sreturns.unshift(r); log('Returned', 'Sales Return', r.no, s.no); return r;
  });
}
function cancelSalesReturn(id, v) {
  return tx(() => {
    need('sreturn', 'delete'); const r = byId('sreturns', id), why = reasonText(v);
    if (r.status !== 'Posted') throw new Error('This return is already ' + r.status.toLowerCase());
    reverseByRef('SReturn', r.no, why); const s = byId('sos', r.so);
    r.lines.forEach(l => { const sl = s.items.find(x => x.item === l.item); if (sl) sl.returned = r3(sl.returned - l.qty); });
    r.status = 'Cancelled'; r.cancelReason = why; log('Cancelled', 'Sales Return', r.no, why); return r;
  });
}

/* ---------- production (daily entry only) ---------- */
const bomFor = (itemId, q) => { const it = byId('items', itemId); return it && it.bom ? it.bom.filter(b => b.item).map(b => ({ item: b.item, qty: r3(N(b.qty) * N(q)), wh: (byId('items', b.item) || {}).wh || '' })) : []; };
function consumeAndProduce(o) {
  // o: {date, item, good, fgWh, consume:[{item,qty,wh}], refModule, refNo, srcType, source, prefix}
  let cost = 0;
  o.consume.forEach(c => { const it = byId('items', c.item); cost += c.qty * N(it.cost); postTxn({ date: o.date, item: c.item, wh: c.wh, type: o.consType, source: o.source, refModule: o.refModule, refNo: o.refNo, refKey: o.prefix + ':' + o.refNo + ':C:' + c.item + ':' + c.wh, qtyOut: c.qty, remarks: 'Used for ' + itemLbl(o.item) }); });
  if (o.good > 0) { wacCost(o.item, o.good, cost > 0 ? r2(cost / o.good) : 0); postTxn({ date: o.date, item: o.item, wh: o.fgWh, type: o.outType, source: o.source, refModule: o.refModule, refNo: o.refNo, refKey: o.prefix + ':' + o.refNo + ':P', qtyIn: o.good, remarks: o.remarks || '' }); }
  return r2(cost);
}
function saveDailyEntry(v) {
  return tx(() => {
    need('production', 'create');
    if (!v.date) throw new Error('Production date is required'); if (v.date > today()) throw new Error('Production date cannot be in the future');
    if (!v.shift) throw new Error('Select the shift'); if (!v.item || !byId('items', v.item)) throw new Error('Select the product');
    const produced = r3(N(v.produced)), rejected = r3(N(v.rejected)); if (!(produced > 0)) throw new Error('Produced quantity must be above zero');
    if (rejected < 0 || rejected > produced) throw new Error('Rejected quantity cannot be more than produced quantity');
    if (!v.wh) throw new Error('Select the warehouse where finished goods are stored');
    const consume = (v.consume || []).filter(c => c.item || N(c.qty)).map(c => { if (!c.item) throw new Error('Choose an item on every material line'); if (!(N(c.qty) > 0)) throw new Error(itemLbl(c.item) + ': used quantity must be above zero'); if (!c.wh) throw new Error(itemLbl(c.item) + ': select the warehouse it is taken from'); return { item: c.item, qty: r3(N(c.qty)), wh: c.wh }; });
    const good = r3(produced - rejected);
    const e = { id: uid(), no: docNo('PRD', v.date), date: v.date, shift: v.shift, dept: v.dept || '', item: v.item, planned: r3(N(v.planned)), produced, rejected, good, wh: v.wh, operator: String(v.operator || '').trim(), remarks: String(v.remarks || '').trim(), consume, status: 'Posted', createdBy: meName(), createdAt: nowTs() };
    e.cost = consumeAndProduce({ date: v.date, item: v.item, good, fgWh: v.wh, consume, refModule: 'Production', refNo: e.no, consType: 'Production Consumption', outType: 'Production Output', source: 'Production', prefix: 'PRD', remarks: nm('shifts', v.shift) + ' shift' });
    DB.dentries.unshift(e); log('Produced', 'Daily Production', e.no, itemLbl(v.item) + ' · ' + qty(good) + ' good'); return e;
  });
}
function cancelDailyEntry(id, v) {
  return tx(() => {
    need('production', 'delete'); const e = byId('dentries', id), why = reasonText(v);
    if (e.status !== 'Posted') throw new Error('This entry is already ' + e.status.toLowerCase());
    reverseByRef('Production', e.no, why); e.status = 'Cancelled'; e.cancelReason = why; log('Cancelled', 'Daily Production', e.no, why); return e;
  });
}

/* ---------- inventory manual transactions ---------- */
const MAN_KINDS = ['Purchase', 'Production', 'Sales', 'Adjustment', 'Transfer'];
function saveManual(kind, v) {
  return tx(() => {
    need('invtxn', 'create');
    if (!v.date) throw new Error('Date is required'); if (v.date > today()) throw new Error('Date cannot be in the future');
    const m = { id: uid(), no: docNo('MTX', v.date, true), kind, date: v.date, remarks: String(v.remarks || '').trim(), status: 'Posted', createdBy: meName(), createdAt: nowTs(), lines: [] };
    const ref = { date: v.date, refModule: 'Manual', refNo: m.no, source: 'Manual' };
    if (kind === 'Purchase') {
      if (!v.wh) throw new Error('Select the warehouse'); Object.assign(m, { party: v.vendor || '', wh: v.wh, ref: String(v.ref || '').trim() });
      cleanLines(v.items).forEach(l => { wacCost(l.item, l.qty, l.rate); postTxn(Object.assign({}, ref, { item: l.item, wh: v.wh, type: 'Manual Purchase', refKey: 'MTX:' + m.no + ':' + l.item, qtyIn: l.qty, remarks: (v.vendor ? nm('vendors', v.vendor) + ' ' : '') + (m.ref || '') })); m.lines.push({ item: l.item, qty: l.qty, rate: l.rate, dir: 'IN' }); });
    } else if (kind === 'Sales') {
      if (!v.wh) throw new Error('Select the warehouse'); Object.assign(m, { party: v.customer || '', wh: v.wh, ref: String(v.ref || '').trim() });
      cleanLines(v.items).forEach(l => { postTxn(Object.assign({}, ref, { item: l.item, wh: v.wh, type: 'Manual Sales', refKey: 'MTX:' + m.no + ':' + l.item, qtyOut: l.qty, remarks: (v.customer ? nm('customers', v.customer) + ' ' : '') + (m.ref || '') })); m.lines.push({ item: l.item, qty: l.qty, rate: l.rate, dir: 'OUT' }); });
    } else if (kind === 'Production') {
      if (!v.item) throw new Error('Select the product'); if (!(N(v.qty) > 0)) throw new Error('Produced quantity must be above zero'); if (!v.wh) throw new Error('Select the finished goods warehouse');
      const consume = (v.consume || []).filter(c => c.item || N(c.qty)).map(c => { if (!c.item || !(N(c.qty) > 0) || !c.wh) throw new Error('Complete every material line (item, quantity, warehouse)'); return { item: c.item, qty: r3(N(c.qty)), wh: c.wh }; });
      Object.assign(m, { wh: v.wh });
      consumeAndProduce({ date: v.date, item: v.item, good: r3(N(v.qty)), fgWh: v.wh, consume, refModule: 'Manual', refNo: m.no, consType: 'Manual Consumption', outType: 'Manual Production', source: 'Manual', prefix: 'MTX' });
      m.lines.push({ item: v.item, qty: r3(N(v.qty)), wh: v.wh, dir: 'IN' }); consume.forEach(c => m.lines.push({ item: c.item, qty: c.qty, wh: c.wh, dir: 'OUT' }));
    } else if (kind === 'Adjustment') {
      if (!v.wh) throw new Error('Select the warehouse'); const why = reasonText(v, 'stockReasons'); Object.assign(m, { wh: v.wh, reason: why });
      (v.items || []).filter(l => l.item || N(l.qty)).forEach(l => { if (!l.item || !(N(l.qty) > 0)) throw new Error('Complete every adjustment line'); const q = r3(N(l.qty)), up = l.dir !== 'Decrease'; postTxn(Object.assign({}, ref, { item: l.item, wh: v.wh, type: 'Adjustment', refKey: 'MTX:' + m.no + ':' + l.item, qtyIn: up ? q : 0, qtyOut: up ? 0 : q, remarks: why })); m.lines.push({ item: l.item, qty: q, dir: up ? 'IN' : 'OUT' }); });
      if (!m.lines.length) throw new Error('Add at least one item line');
    } else if (kind === 'Transfer') {
      if (!v.wh || !v.wh2) throw new Error('Select both the from and to warehouse'); if (v.wh === v.wh2) throw new Error('From and to warehouse must be different'); Object.assign(m, { wh: v.wh, wh2: v.wh2 });
      cleanLines(v.items).forEach(l => { postTxn(Object.assign({}, ref, { item: l.item, wh: v.wh, type: 'Transfer Out', refKey: 'MTX:' + m.no + ':O:' + l.item, qtyOut: l.qty, remarks: 'To ' + nm('warehouses', v.wh2) })); postTxn(Object.assign({}, ref, { item: l.item, wh: v.wh2, type: 'Transfer In', refKey: 'MTX:' + m.no + ':I:' + l.item, qtyIn: l.qty, remarks: 'From ' + nm('warehouses', v.wh) })); m.lines.push({ item: l.item, qty: l.qty, dir: 'TRF' }); });
    } else throw new Error('Unknown transaction type');
    DB.manual.unshift(m); log('Posted', 'Inventory ' + kind, m.no, m.lines.length + ' line(s)'); return m;
  });
}
function cancelManual(id, v) {
  return tx(() => {
    need('invtxn', 'delete'); const m = byId('manual', id), why = reasonText(v);
    if (m.status !== 'Posted') throw new Error('This entry is already ' + m.status.toLowerCase());
    reverseByRef('Manual', m.no, why); m.status = 'Cancelled'; m.cancelReason = why; log('Cancelled', 'Inventory ' + m.kind, m.no, why); return m;
  });
}

/* ---------- petty cash ---------- */
const accName = id => nm('cashAccounts', id);
const cashBal = acc => r2(N((byId('cashAccounts', acc) || {}).opening) + DB.cashEntries.filter(e => e.account === acc && e.status === 'Posted').reduce((s, e) => s + (e.kind === 'Received' ? e.amount : -e.amount), 0));
const cashTotal = () => r2(DB.cashAccounts.filter(a => a.active !== false).reduce((s, a) => s + cashBal(a.id), 0));
function cashStatement() {
  const ents = DB.cashEntries.slice().sort((a, b) => (a.date + String(a.seq || 0).padStart(9, '0')).localeCompare(b.date + String(b.seq || 0).padStart(9, '0')));
  const per = {}; DB.cashAccounts.forEach(a => per[a.id] = N(a.opening)); let all = DB.cashAccounts.reduce((s, a) => s + N(a.opening), 0);
  return ents.map(e => {
    const o = Object.assign({}, e, { inAmt: e.kind === 'Received' ? e.amount : 0, outAmt: e.kind === 'Expense' ? e.amount : 0 });
    if (e.status === 'Posted') { const d = e.kind === 'Received' ? e.amount : -e.amount; per[e.account] = r2(per[e.account] + d); all = r2(all + d); o.rb = per[e.account]; o.rbAll = all; }
    return o;
  });
}
function saveCashEntry(kind, v) {
  return tx(() => {
    need('cashentry', 'create');
    if (!v.date) throw new Error('Date is required'); if (v.date > today()) throw new Error('Date cannot be in the future');
    const acc = byId('cashAccounts', v.account); if (!acc) throw new Error('Select the cash account');
    const amount = r2(N(v.amount)); if (!(amount > 0)) throw new Error('Amount must be above zero');
    if (!v.mode) throw new Error('Select the payment mode');
    const e = { id: uid(), no: docNo(kind === 'Received' ? 'CRC' : 'EXP', v.date), seq: (DB.seq.cashSeq = (DB.seq.cashSeq || 0) + 1), kind, date: v.date, account: acc.id, amount, mode: v.mode, ref: String(v.ref || '').trim(), remarks: String(v.remarks || '').trim(), att: v.att || [], status: 'Posted', createdBy: meName(), createdAt: nowTs() };
    if (kind === 'Received') { if (!String(v.party || '').trim()) throw new Error('Enter who the cash was received from'); e.party = String(v.party).trim(); }
    else {
      if (!v.category) throw new Error('Select the expense category'); if (!String(v.party || '').trim()) throw new Error('Enter who was paid'); e.party = String(v.party).trim(); e.category = v.category;
      if (!DB.settings.allowNegativeCash && cashBal(acc.id) - amount < 0) throw new Error('Not enough cash in ' + acc.name + ': balance is ' + inr(cashBal(acc.id)));
    }
    DB.cashEntries.unshift(e);
    log(kind === 'Received' ? 'Cash received' : 'Expense', 'Petty Cash', e.no, inr(amount)); return e;
  });
}
function cancelCashEntry(id, v) {
  return tx(() => {
    need('cashentry', 'delete'); const e = byId('cashEntries', id), why = reasonText(v);
    if (e.status !== 'Posted') throw new Error('This entry is already ' + e.status.toLowerCase());
    const was = e.status; e.status = 'Cancelled'; e.cancelReason = why;
    if (was === 'Posted' && e.kind === 'Received' && !DB.settings.allowNegativeCash && cashBal(e.account) < 0) throw new Error('Cannot cancel: the cash already spent would make ' + accName(e.account) + ' negative');
    log('Cancelled', 'Petty Cash', e.no, why); return e;
  });
}

/* ---------- machines & maintenance ---------- */
const isBreakdown = j => /breakdown/i.test(nm('maintTypes', j.type));
const jobOpen = j => j.status === 'Open' || j.status === 'In Progress';
const jobCost = j => r2(N(j.labour) + N(j.other) + N(j.spareCost));
function refreshMachine(id) {
  const m = byId('machines', id); if (!m || m.status === 'Retired') return;
  const open = DB.jobs.filter(j => j.machine === id && jobOpen(j));
  m.status = open.some(isBreakdown) ? 'Breakdown' : open.length ? 'Under Maintenance' : 'Running';
}
function saveMachine(v, id) {
  return tx(() => {
    need('machines', id ? 'edit' : 'create');
    const code = String(v.code || '').trim(), name = String(v.name || '').trim(); if (!code || !name) throw new Error('Machine ID and name are required');
    if (DB.machines.some(m => m.code.toLowerCase() === code.toLowerCase() && m.id !== id)) throw new Error('Machine ID ' + code + ' already exists');
    if (!v.type) throw new Error('Select the machine type');
    let m = id ? byId('machines', id) : null; if (!m) { m = { id: uid(), status: 'Running' }; DB.machines.push(m); }
    Object.assign(m, { code, name, type: v.type, brand: String(v.brand || '').trim(), model: String(v.model || '').trim(), serial: String(v.serial || '').trim(), dept: v.dept || '', location: String(v.location || '').trim(), purchaseDate: v.purchaseDate || '', warranty: v.warranty || '', photo: v.photo || '', remarks: String(v.remarks || '').trim(), purchaseAmount: N(v.purchaseAmount), supplier: v.supplier || '', invoiceNo: String(v.invoiceNo || '').trim(), guarantee: v.guarantee || '', amcVendor: String(v.amcVendor || '').trim(), amcTill: v.amcTill || '', capacity: String(v.capacity || '').trim(), installDate: v.installDate || '', serviceDays: N(v.serviceDays), lastService: v.lastService || '', operator: String(v.operator || '').trim(), insurance: String(v.insurance || '').trim(), insuranceTill: v.insuranceTill || '', docs: v.docs || [] });
    if (v.status === 'Retired') m.status = 'Retired'; else if (m.status === 'Retired') { m.status = 'Running'; refreshMachine(m.id); }
    log(id ? 'Updated' : 'Created', 'Machine', code, name); return m;
  });
}
function saveJob(v, id) {
  return tx(() => {
    need('machines', id ? 'edit' : 'create');
    const m = byId('machines', v.machine); if (!m) throw new Error('Select the machine');
    if (!v.type) throw new Error('Select the maintenance type'); if (!v.date) throw new Error('Date is required');
    if (!String(v.problem || '').trim()) throw new Error('Describe the problem or work to be done');
    let j = id ? byId('jobs', id) : null;
    if (j && !jobOpen(j)) throw new Error('This repair is ' + j.status.toLowerCase() + ' and cannot be edited');
    const status = v.status || 'Open'; if (['Open', 'In Progress', 'Completed'].indexOf(status) < 0) throw new Error('Choose a valid status');
    if (v.endDate && v.endDate < v.date) throw new Error('Completion date cannot be before the start date');
    if (status === 'Completed' && !v.endDate) throw new Error('Enter the completion date');
    if (!j) { j = { id: uid(), no: docNo('MNT', v.date), createdBy: meName(), createdAt: nowTs() }; DB.jobs.unshift(j); }
    const spares = (v.spares || []).filter(s => s.item || N(s.qty)).map(s => { if (!s.item || !(N(s.qty) > 0) || !s.wh) throw new Error('Complete every spare part line (item, quantity, warehouse)'); return { item: s.item, qty: r3(N(s.qty)), wh: s.wh, rate: N((byId('items', s.item) || {}).cost) }; });
    Object.assign(j, { date: v.date, machine: m.id, type: v.type, problem: String(v.problem).trim(), action: String(v.action || '').trim(), technician: String(v.technician || '').trim(), status, endDate: v.endDate || '', downtime: N(v.downtime), labour: N(v.labour), other: N(v.other), spares, remarks: String(v.remarks || '').trim() });
    j.spareCost = r2(spares.reduce((s, x) => s + x.qty * x.rate, 0));
    if (status === 'Completed') spares.forEach(s => postTxn({ date: v.endDate, item: s.item, wh: s.wh, type: 'Maintenance Spare', source: 'Maintenance', refModule: 'Job', refNo: j.no, refKey: 'MNT:' + j.no + ':' + s.item + ':' + s.wh, qtyOut: s.qty, remarks: m.name }));
    j.total = jobCost(j); refreshMachine(m.id);
    log(id ? 'Updated' : 'Logged', 'Maintenance', j.no, m.name + ' · ' + status); return j;
  });
}
function cancelJob(id, v) {
  return tx(() => {
    need('machines', 'delete'); const j = byId('jobs', id), why = reasonText(v);
    if (j.status === 'Cancelled') throw new Error('Already cancelled');
    if (j.status === 'Completed') reverseByRef('Job', j.no, why);
    j.status = 'Cancelled'; j.cancelReason = why; refreshMachine(j.machine); log('Cancelled', 'Maintenance', j.no, why); return j;
  });
}
const machineCost = id => r2(DB.jobs.filter(j => j.machine === id && j.status === 'Completed').reduce((s, j) => s + jobCost(j), 0));

/* ---------- alerts ---------- */
function alerts() {
  const a = [], t = today();
  lowItems().slice(0, 8).forEach(i => a.push({ level: onHand(i.id) <= 0 ? 'bad' : 'warn', msg: itemLbl(i.id) + (onHand(i.id) <= 0 ? ' is out of stock' : ' is below minimum (' + qty(onHand(i.id)) + ' of ' + qty(i.min) + ')'), route: '/inventory' }));
  DB.pos.filter(p => ['Open', 'Partial'].indexOf(p.status) >= 0 && p.expected && p.expected < t).forEach(p => a.push({ level: 'warn', msg: p.no + ' delivery is late by ' + diffDays(t, p.expected) + ' day(s)', route: '/purchase/receiving' }));
  DB.sos.filter(s => ['Open', 'Partial'].indexOf(s.status) >= 0 && s.expected && s.expected < t).forEach(s => a.push({ level: 'warn', msg: s.no + ' dispatch is late by ' + diffDays(t, s.expected) + ' day(s)', route: '/sales/dispatch' }));
  DB.machines.filter(m => m.status === 'Breakdown').forEach(m => a.push({ level: 'bad', msg: m.name + ' is in breakdown', route: '/maintenance/machines' }));
  DB.cashAccounts.forEach(c => { if (cashBal(c.id) < 0) a.push({ level: 'bad', msg: c.name + ' has a negative balance', route: '/cash/entries' }); });
  return a;
}

/* --- seed.js --- */
/* ===================== demo data (built by running the real workflows) ===================== */
function seedDemo() {
  DB = blankDB();
  const D = n => addDays(today(), -n), mk = (col, rows) => rows.map(r => { const o = Object.assign({ id: uid(), active: true }, r); DB[col].push(o); return o; });
  const names = (col, arr) => mk(col, arr.map(n => ({ name: n })));
  names('paymentTerms', DEFAULT_PAYTERMS);
  names('units', ['Nos', 'Kg', 'Ltr', 'Mtr', 'Box']);
  names('departments', ['Production', 'Assembly', 'Packing', 'Maintenance', 'Stores', 'Accounts']);
  names('shifts', ['Day', 'Night', 'General']);
  names('expenseCategories', ['Tea and Refreshments', 'Transport', 'Repairs', 'Stationery', 'Labour', 'Fuel', 'Miscellaneous']);
  names('paymentModes', ['Cash', 'UPI', 'Bank Transfer', 'Cheque']);
  names('machineTypes', ['CNC Machine', 'Press', 'Compressor', 'Packing Machine', 'Welding Machine', 'Generator']);
  names('maintTypes', ['Breakdown Repair', 'Preventive Maintenance', 'Routine Service', 'Calibration']);
  names('returnReasons', ['Damaged material', 'Quality issue', 'Wrong item', 'Excess quantity', 'Customer rejection']);
  names('cancelReasons', ['Customer request', 'Vendor unable to supply', 'Wrong entry', 'Duplicate entry', 'Price issue', 'Other']);
  names('stockReasons', ['Opening stock', 'Stock count difference', 'Damage / wastage', 'Found extra', 'Sample / testing']);
  const W = {}; mk('warehouses', [{ code: 'MAIN', name: 'Main Store' }, { code: 'FG', name: 'Finished Goods Store' }, { code: 'SPARE', name: 'Spare Parts Store' }, { code: 'SCRAP', name: 'Rejection and Scrap Store' }]).forEach(w => W[w.code] = w.id);
  const unit = n => mid('units', n), dept = n => mid('departments', n);
  const U = {}; mk('users', [
    { name: 'Suresh Agarwal', username: 'admin', password: 'admin123', role: 'Super Admin', dept: 'Management' },
    { name: 'Neha Sharma', username: 'mgmt', password: 'mgmt123', role: 'Management', dept: 'Management' },
    { name: 'Rakesh Verma', username: 'purchase', password: 'purchase123', role: 'Purchase Manager', dept: 'Purchase' },
    { name: 'Anita Singh', username: 'sales', password: 'sales123', role: 'Sales Manager', dept: 'Sales' },
    { name: 'Vikram Rao', username: 'production', password: 'production123', role: 'Production Manager', dept: 'Production' },
    { name: 'Manoj Yadav', username: 'store', password: 'store123', role: 'Store Manager', dept: 'Stores' },
    { name: 'Pooja Mehta', username: 'accounts', password: 'accounts123', role: 'Accountant', dept: 'Accounts' },
    { name: 'Imran Khan', username: 'maint', password: 'maint123', role: 'Maintenance Manager', dept: 'Maintenance' },
    { name: 'Deepak Kumar', username: 'operator', password: 'operator123', role: 'Operator', dept: 'Production' }
  ]).forEach(u => U[u.username] = u);
  ctx.user = U.admin;
  const IT = {}; const items = [
    ['RM-001', 'Steel Sheet 2mm', 'Raw Material', 'Kg', 'Raw Material', 100, 68, 'MAIN'], ['RM-002', 'Aluminium Rod 20mm', 'Raw Material', 'Kg', 'Raw Material', 60, 215, 'MAIN'],
    ['RM-003', 'Copper Wire 1.5 sq mm', 'Raw Material', 'Kg', 'Raw Material', 50, 640, 'MAIN'], ['RM-004', 'Plastic Granules', 'Raw Material', 'Kg', 'Raw Material', 50, 92, 'MAIN'],
    ['RM-005', 'Industrial Paint Grey', 'Raw Material', 'Ltr', 'Raw Material', 40, 310, 'MAIN'], ['PK-001', 'Carton Box Large', 'Packing Material', 'Nos', 'Packing Material', 200, 18, 'MAIN'],
    ['PK-002', 'Foam Sheet', 'Packing Material', 'Nos', 'Packing Material', 100, 6, 'MAIN'], ['CN-001', 'Welding Rod Pack', 'Consumable', 'Box', 'Consumables', 5, 420, 'MAIN'],
    ['SP-001', 'Bearing 6205', 'Spare Part', 'Nos', 'Spare Parts', 10, 140, 'SPARE'], ['SP-002', 'Drive Belt B-52', 'Spare Part', 'Nos', 'Spare Parts', 6, 255, 'SPARE'],
    ['FG-001', 'Control Panel Box', 'Finished Good', 'Nos', 'Finished Goods', 20, 1180, 'FG'], ['FG-002', 'Motor Housing', 'Finished Good', 'Nos', 'Finished Goods', 20, 760, 'FG'], ['FG-003', 'Cable Assembly', 'Finished Good', 'Nos', 'Finished Goods', 15, 310, 'FG']];
  items.forEach(r => { const o = { id: uid(), active: true, code: r[0], name: r[1], type: r[2], unit: unit(r[3]), min: r[5], cost: r[6], price: { 'FG-001': 1450, 'FG-002': 980, 'FG-003': 420 }[r[0]] || Math.round(r[6] * 1.25), wh: W[r[7]], bom: [], hsn: { RM: '7208', PK: '4819', CN: '8311', SP: '8482', FG: '8537' }[r[0].slice(0, 2)] || '', taxPct: 18 }; DB.items.push(o); IT[r[0]] = o; });
  const bom = (c, arr) => IT[c].bom = arr.map(a => ({ item: IT[a[0]].id, qty: a[1] }));
  bom('FG-001', [['RM-001', 2.5], ['RM-005', 0.2], ['PK-001', 1]]); bom('FG-002', [['RM-002', 1.8], ['RM-005', 0.1], ['PK-001', 1], ['PK-002', 2]]); bom('FG-003', [['RM-003', 0.9], ['RM-004', 0.3], ['PK-001', 1]]);
  const V = mk('vendors', [
    { name: 'Bharat Steel Traders', contact: 'Mahesh Gupta', phone: '9810011223', gst: '07AAACB1234F1Z5', city: 'Delhi', address: 'Mayapuri Industrial Area' },
    { name: 'Metro Metals and Alloys', contact: 'Sunil Jain', phone: '9822004455', gst: '27AABCM5566K1ZP', city: 'Mumbai', address: 'Andheri East' },
    { name: 'Shree Packaging House', contact: 'Kiran Patel', phone: '9898012345', gst: '24AAAFS7788L1Z2', city: 'Ahmedabad', address: 'Naroda GIDC' },
    { name: 'Techno Spares and Tools', contact: 'Ajay Nair', phone: '9446001122', gst: '32AAGCT9900M1Z8', city: 'Kochi', address: 'Edapally' },
    { name: 'Polymer Plus Industries', contact: 'Rohit Shah', phone: '9825077889', gst: '24AABCP3344N1ZK', city: 'Vadodara', address: 'Makarpura' }]);
  const C = mk('customers', [
    { name: 'Apex Electricals Pvt Ltd', contact: 'Sandeep Joshi', phone: '9811122334', gst: '07AAACA1122B1Z9', city: 'Delhi', address: 'Okhla Phase 2' },
    { name: 'Kalyani Engineering Works', contact: 'Prakash Kale', phone: '9823344556', gst: '27AAACK4433D1Z1', city: 'Pune', address: 'Bhosari MIDC' },
    { name: 'Sunrise Automation', contact: 'Meera Iyer', phone: '9840099887', gst: '33AABCS7766E1ZQ', city: 'Chennai', address: 'Ambattur Estate' },
    { name: 'National Power Systems', contact: 'Arvind Mishra', phone: '9919988776', gst: '09AAACN5544F1ZR', city: 'Noida', address: 'Sector 63' }]);
  // opening stock
  const opening = (wh, rows) => saveManual('Adjustment', { date: D(30), wh: W[wh], reason: mid('stockReasons', 'Opening stock'), remarks: 'Opening balance', items: rows.map(r => ({ item: IT[r[0]].id, qty: r[1], dir: 'Increase' })) });
  opening('MAIN', [['PK-001', 600], ['PK-002', 400], ['CN-001', 10], ['RM-004', 25]]); opening('SPARE', [['SP-001', 40], ['SP-002', 15]]);
  // purchase orders and receipts
  const L = (c, q, r, t) => ({ item: IT[c].id, qty: q, rate: r, taxPct: t == null ? 18 : t });
  const po = (v, d, exp, rows) => savePO({ vendor: V[v].id, date: d, wh: W.MAIN, payTerms: mid('paymentTerms', '30 days'), remarks: '', items: rows.map(r => Object.assign({ exp }, r)) }, null);
  const rcv = (p, d, m, ch) => saveReceipt({ po: p.id, date: d, challan: ch, vehicle: 'MH12AB' + (1000 + Math.floor(Math.random() * 8999)), wh: W.MAIN, remarks: '', lines: p.items.map(l => ({ item: l.item, now: m[Object.keys(IT).find(k => IT[k].id === l.item)] || 0 })) });
  const po1 = po(0, D(26), D(22), [L('RM-001', 500, 68), L('RM-005', 100, 310)]); rcv(po1, D(24), { 'RM-001': 500, 'RM-005': 60 }, 'CH-4411'); rcv(po1, D(16), { 'RM-005': 40 }, 'CH-4520');
  const po2 = po(1, D(21), D(18), [L('RM-002', 300, 215), L('RM-003', 120, 640)]); const g2 = rcv(po2, D(19), { 'RM-002': 300, 'RM-003': 100 }, 'MM-8802');
  savePurchaseReturn({ po: po2.id, date: D(17), wh: W.MAIN, reason: mid('returnReasons', 'Quality issue'), remarks: 'Insulation damaged on one coil', lines: po2.items.map(l => ({ item: l.item, now: l.item === IT['RM-003'].id ? 5 : 0 })) });
  po(2, D(11), D(-4), [L('PK-001', 2000, 18), L('PK-002', 1000, 6)]);
  po(4, D(12), D(5), [L('RM-004', 400, 92)]);
  const po5 = po(3, D(9), D(3), [L('CN-001', 20, 420), L('SP-001', 100, 140)]); cancelPO(po5.id, { reason: mid('cancelReasons', 'Vendor unable to supply'), note: 'Vendor stock out', lines: po5.items.map(l => ({ item: l.item, now: l.qty })) });
  // production
  const FG = W.FG;
  for (let i = 15; i >= 1; i--) {
    if (i % 7 === 0) continue; const date = D(i);
    const prod = (code, planned, produced, rejected, shift, op) => { const it = IT[code]; saveDailyEntry({ date, shift: mid('shifts', shift), dept: dept('Production'), item: it.id, planned, produced, rejected, wh: FG, operator: op, remarks: '', consume: bomFor(it.id, produced) }); };
    prod('FG-001', 16, 12 + (i % 4), i % 4 === 0 ? 1 : 0, 'Day', 'Deepak Kumar'); prod('FG-002', 12, 8 + (i % 4), i % 6 === 0 ? 1 : 0, 'Night', 'Ravi Patel');
    if (i % 3 === 0) prod('FG-003', 10, 10, 0, 'General', 'Deepak Kumar');
  }
  // sales
  const so = (c, d, exp, rows, cp) => saveSO({ customer: C[c].id, date: d, payTerms: mid('paymentTerms', '30 days'), custPo: cp || '', remarks: '', items: rows.map(r => Object.assign({ exp }, r)) }, null);
  const dsp = (s, d, m, veh, ch) => saveDispatch({ so: s.id, date: d, wh: FG, vehicle: veh, transporter: 'VRL Logistics', challan: ch, remarks: '', lines: s.items.map(l => ({ item: l.item, now: m[Object.keys(IT).find(k => IT[k].id === l.item)] || 0 })) });
  const so1 = so(0, D(12), D(6), [L('FG-001', 100, 1450), L('FG-002', 60, 980)], 'APX/PO/2291'); const d1 = dsp(so1, D(9), { 'FG-001': 60, 'FG-002': 60 }, 'DL1CAB4521', 'DC-1001');
  saveSalesReturn({ so: so1.id, date: D(7), wh: W.SCRAP, reason: mid('returnReasons', 'Damaged material'), remarks: 'Transit damage', lines: so1.items.map(l => ({ item: l.item, now: l.item === IT['FG-002'].id ? 2 : 0 })) });
  const so2 = so(1, D(8), D(4), [L('FG-001', 40, 1450), L('FG-003', 30, 420)], 'KEW-7781'); dsp(so2, D(5), { 'FG-001': 40, 'FG-003': 30 }, 'MH14XY7788', 'DC-1002');
  so(2, D(5), D(-3), [L('FG-002', 80, 980)], 'SA/22/118'); so(3, D(3), D(-10), [L('FG-001', 200, 1450)], 'NPS/5543');
  const so5 = so(0, D(4), D(-5), [L('FG-003', 25, 420)]); cancelSO(so5.id, { reason: mid('cancelReasons', 'Customer request'), note: 'Order postponed by customer', lines: so5.items.map(l => ({ item: l.item, now: l.qty })) });
  // manual inventory
  saveManual('Purchase', { date: D(6), vendor: V[3].id, wh: W.SPARE, ref: 'BILL-7710', items: [{ item: IT['SP-002'].id, qty: 10, rate: 262 }] });
  saveManual('Adjustment', { date: D(5), wh: W.SPARE, reason: mid('stockReasons', 'Damage / wastage'), items: [{ item: IT['SP-001'].id, qty: 2, dir: 'Decrease' }] });
  saveManual('Transfer', { date: D(4), wh: W.MAIN, wh2: W.FG, items: [{ item: IT['PK-001'].id, qty: 100 }] });
  // petty cash
  const A = mk('cashAccounts', [{ name: 'Factory Petty Cash', holder: 'Ramesh Kumar', opening: 25000 }, { name: 'Stores Cash', holder: 'Manoj Yadav', opening: 10000 }]);
  const pm = n => mid('paymentModes', n), ec = n => mid('expenseCategories', n);
  const cr = (d, a, party, amt, mode, ref) => saveCashEntry('Received', { date: d, account: A[a].id, party, amount: amt, mode: pm(mode), ref: ref || '', remarks: '' });
  const ex = (d, a, cat, party, amt, mode, ref) => saveCashEntry('Expense', { date: d, account: A[a].id, category: ec(cat), party, amount: amt, mode: pm(mode), ref: ref || '', remarks: '' });
  cr(D(20), 0, 'Head Office', 30000, 'Bank Transfer', 'NEFT-5521'); ex(D(19), 0, 'Transport', 'Raju Tempo', 1800, 'Cash'); ex(D(17), 0, 'Tea and Refreshments', 'Canteen', 640, 'Cash');
  ex(D(15), 0, 'Stationery', 'Gupta Stationers', 1250, 'UPI', 'INV-331'); ex(D(13), 1, 'Labour', 'Loading team', 2200, 'Cash'); cr(D(11), 1, 'Head Office', 12000, 'Cash');
  ex(D(10), 0, 'Repairs', 'Local Electrician', 3400, 'Cash'); ex(D(8), 0, 'Fuel', 'HP Petrol Pump', 2600, 'UPI'); cr(D(8), 0, 'Head Office', 15000, 'Bank Transfer', 'NEFT-5598');
  ex(D(6), 1, 'Miscellaneous', 'Courier charges', 480, 'Cash'); ex(D(4), 0, 'Transport', 'Raju Tempo', 2100, 'Cash'); ex(D(3), 1, 'Tea and Refreshments', 'Canteen', 720, 'Cash'); ex(D(2), 0, 'Transport', 'Shree Cargo Movers', 8500, 'Bank Transfer', 'FRT-0098');
  // machines and maintenance
  const mt = n => mid('machineTypes', n), ty = n => mid('maintTypes', n);
  const M = ['CNC Lathe', 'Hydraulic Press 50T', 'Air Compressor 10HP', 'Packing Machine', 'Arc Welding Set'].map((n, i) => saveMachine({ code: 'MC-00' + (i + 1), name: n, type: mt(['CNC Machine', 'Press', 'Compressor', 'Packing Machine', 'Welding Machine'][i]), brand: ['Jyoti', 'Pragati', 'Elgi', 'Pack-Tech', 'ESAB'][i], model: ['DX-200', 'HP-50', 'EG10', 'PT-2', 'Arc400'][i], serial: 'SN' + (4400 + i * 17), dept: dept(i === 3 ? 'Packing' : 'Production'), location: 'Shop floor ' + (i < 3 ? 'A' : 'B'), purchaseDate: D(900 + i * 120), warranty: D(-200 + i * 40) }, null));
  saveJob({ date: D(20), machine: M[0].id, type: ty('Preventive Maintenance'), problem: 'Monthly lubrication and alignment check', action: 'Lubricated slides, aligned spindle', technician: 'Salim Ansari', status: 'Completed', endDate: D(20), downtime: 2, labour: 600, other: 150, spares: [] }, null);
  saveJob({ date: D(11), machine: M[1].id, type: ty('Breakdown Repair'), problem: 'Hydraulic oil leakage from main cylinder', action: 'Seal kit replaced, bearing changed', technician: 'Salim Ansari', status: 'Completed', endDate: D(10), downtime: 14, labour: 1800, other: 400, spares: [{ item: IT['SP-001'].id, qty: 2, wh: W.SPARE }] }, null);
  saveJob({ date: D(2), machine: M[2].id, type: ty('Breakdown Repair'), problem: 'Compressor not building pressure, motor trips', action: '', technician: 'Imran Khan', status: 'In Progress', endDate: '', downtime: 0, labour: 0, other: 0, spares: [] }, null);
  saveJob({ date: D(1), machine: M[3].id, type: ty('Routine Service'), problem: 'Sealing jaw teflon change and belt tension', action: '', technician: 'Salim Ansari', status: 'Open', endDate: '', downtime: 0, labour: 0, other: 0, spares: [] }, null);
  ctx.user = null; DB.seeded = true; DB.logs = DB.logs.filter(l => false); log('Seeded', 'System', '', 'Demo data loaded'); save();
}

/* --- shell.js --- */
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

/* --- pages_purchase.js --- */
/* ===================== Purchase: dashboard, orders, receiving, returns ===================== */
const poRows = () => DB.pos.map(p => ({ id: p.id, p, s: poStats(p) }));
const poOpen = p => p.status === 'Open' || p.status === 'Partial';
const poSt = r => badge(r.p.status);
const lateBadge = (d, open) => d && open && d < today() ? ' <span class="badge b-bad">Late ' + diffDays(today(), d) + 'd</span>' : '';
const ptName = id => { const x = byId('paymentTerms', id); return x ? x.name : (id || ''); };
const poLinesFor = p => p.items.map(l => ({ item: l.item, itemL: itemLbl(l.item), unit: unitOf(l.item), ord: qty(l.qty), rec: qty(l.received), can: qty(N(l.cancelled)), pend: qty(pendQ(l, l.received)), ret: qty(l.returned), max: qty(l.received - l.returned), now: '' }));
const lineFoot = (rows) => '<b>Total quantity: ' + qty(rows.reduce((s, r) => s + N(r.now), 0)) + '</b>';
/* transport block shared by Receive material and Dispatch forms */
const transportFields = () => [
  { n: 'tr', l: 'Transport charges?', t: 'select', noblank: true, reload: true, opts: () => ['No', 'Yes'] },
  { n: 'trAmt', l: 'Transport / vehicle amount ₹', t: 'number', min: 0, showIf: v => v.tr === 'Yes' },
  { n: 'bilty', l: 'Bilty number (optional)', t: 'text', showIf: v => v.tr === 'Yes' },
  { n: 'biltyImg', l: 'Bilty image (optional)', t: 'image', showIf: v => v.tr === 'Yes' }];
const transportKV = t => t && t.yes ? [['Transport charges', inr(t.amount)], ['Bilty number', t.bilty], ['Bilty image', t.img ? '<img class="img" style="max-width:200px" alt="" src="' + t.img + '">' : '', 1]] : [['Transport charges', 'No']];

/* ---------- purchase order form ---------- */
function poForm(id) {
  need('po', id ? 'edit' : 'create'); const p = id ? byId('pos', id) : null; if (p && !poOpen(p)) throw new Error('Only open purchase orders can be edited');
  const amt = r => N(r.qty) * N(r.rate) * (1 + N(r.taxPct) / 100);
  openForm({
    title: p ? 'Edit purchase order ' + p.no : 'New purchase order', wide: true, note: 'Pick the category on each line, then the item. Delivery date is entered item-wise.',
    values: p ? { vendor: p.vendor, wh: p.wh, payTerms: p.payTerms, remarks: p.remarks, terms: p.terms, items: p.items.map(l => Object.assign({}, l, { cat: (byId('items', l.item) || {}).type || '' })) } : { wh: (optWh()[0] || {}).v, terms: DB.settings.poTerms, items: [] },
    fields: [
      { n: 'h1', l: 'Order details', t: 'head' },
      { n: 'vendor', l: 'Vendor', t: 'select', req: true, opts: optVendors }, { n: 'wh', l: 'Deliver to warehouse', t: 'select', req: true, noblank: true, opts: optWh },
      { n: 'payTerms', l: 'Payment terms', t: 'select', opts: () => optM('paymentTerms') }, { n: 'remarks', l: 'Remarks', t: 'text' },
      { n: 'h2', l: 'Items', t: 'head' },
      { n: 'items', l: '', t: 'lines', addLabel: 'Add item', blank: () => ({ cat: '', item: '', desc: '', qty: '', rate: '', taxPct: 18, exp: '' }), foot: rows => '<b>Subtotal ' + inr(rows.reduce((s, r) => s + N(r.qty) * N(r.rate), 0)) + ' · Tax ' + inr(rows.reduce((s, r) => s + N(r.qty) * N(r.rate) * N(r.taxPct) / 100, 0)) + ' · Total: ' + inr(rows.reduce((s, r) => s + amt(r), 0)) + '</b>',
        cols: [{ n: 'cat', l: 'Category', t: 'select', w: '13%', opts: () => ITEM_TYPES, onChange: r => { r.item = ''; } },
          { n: 'item', l: 'Item name', t: 'select', w: '20%', opts: (v, r) => optItems(i => !r.cat || i.type === r.cat), onChange: r => { const it = byId('items', r.item); if (it) { r.cat = it.type; r.rate = it.cost; r.taxPct = it.taxPct != null ? it.taxPct : 18; } } },
          { n: 'desc', l: 'Description', t: 'text', w: '13%' }, { n: 'unit', l: 'Unit', t: 'calc', calc: r => esc(unitOf(r.item)) }, { n: 'qty', l: 'Qty', t: 'number', w: '8%' }, { n: 'rate', l: 'Rate ₹', t: 'number', w: '9%' }, { n: 'taxPct', l: 'Tax %', t: 'number', w: '8%' }, { n: 'exp', l: 'Delivery date', t: 'date', w: '14%' }, { n: 'amt', l: 'Amount', t: 'calc', calc: r => inr(amt(r)) }] },
      { n: 'h3', l: 'Terms', t: 'head' },
      { n: 'terms', l: 'Terms and conditions (printed on the PO copy)', t: 'textarea', full: true }],
    onSubmit: v => { run(() => savePO(v, id), id ? 'Purchase order updated' : 'Purchase order created'); }
  });
}
ACT.poNew = () => poForm(); ACT.poEdit = id => { closeAllOv(); poForm(id); };
ACT.poCancel = id => { closeAllOv(); cancelQtyForm({ kind: 'po', id }); };
/* cancel form: asks the quantity to cancel on every item, and only that quantity is cancelled */
function cancelQtyForm(o) {
  const isPO = o.kind === 'po', d = isPO ? byId('pos', o.id) : byId('sos', o.id); need(isPO ? 'po' : 'so', 'delete');
  if (['Open', 'Partial'].indexOf(d.status) < 0) throw new Error('This order is already ' + d.status.toLowerCase());
  const done = isPO ? 'received' : 'dispatched', rows = d.items.map(l => ({ item: l.item, itemL: itemLbl(l.item), unit: unitOf(l.item), ord: qty(l.qty), done: qty(l[done]), can: qty(N(l.cancelled)), pend: qty(pendQ(l, l[done])), now: '' }));
  openForm({
    title: 'Cancel ' + (isPO ? 'purchase order ' : 'sales order ') + d.no, wide: true, note: 'Enter the quantity to cancel against each item. Only that quantity is cancelled; the rest of the order stays open.',
    values: { lines: rows },
    fields: [{ n: 'reason', l: 'Reason', t: 'select', req: true, opts: () => optM('cancelReasons') }, { n: 'note', l: 'Remarks', t: 'text', ph: 'Optional' },
      { n: 'lines', l: 'Items', t: 'lines', fixed: true, foot: r => '<b>Total cancel quantity: ' + qty(r.reduce((s, x) => s + N(x.now), 0)) + '</b>', cols: [{ n: 'itemL', l: 'Item', t: 'text-ro' }, { n: 'unit', l: 'Unit', t: 'text-ro' }, { n: 'ord', l: isPO ? 'PO qty' : 'Order qty', t: 'text-ro' }, { n: 'done', l: isPO ? 'Received' : 'Dispatched', t: 'text-ro' }, { n: 'can', l: 'Cancelled', t: 'text-ro' }, { n: 'pend', l: 'Pending', t: 'text-ro' }, { n: 'now', l: 'Cancel now', t: 'number', w: '16%' }] }],
    onSubmit: v => { run(() => (isPO ? cancelPO : cancelSO)(o.id, v), 'Cancelled the quantity you entered'); }
  });
}
ACT.vtab = (id, el) => { const h = el.closest('.vt'); $$('.tabs button', h).forEach(b => b.classList.toggle('on', b === el)); $$('.vpane', h).forEach(x => x.hidden = x.dataset.pane !== id); };
function poTimeline(p) {
  const ev = [{ d: p.date, o: 0, t: 'Purchase order created', by: p.createdBy, c: 'info' }];
  DB.receipts.filter(r => r.po === p.id).forEach(r => ev.push({ d: r.date, o: 1, t: (r.status === 'Posted' ? 'Received ' : 'Receipt cancelled · ') + qty(sumQty(r.lines)) + ' · ' + r.no + (r.challan ? ' · challan ' + r.challan : ''), by: r.createdBy, c: r.status === 'Posted' ? 'good' : 'bad' }));
  DB.preturns.filter(r => r.po === p.id).forEach(r => ev.push({ d: r.date, o: 2, t: 'Returned ' + qty(sumQty(r.lines)) + ' to vendor · ' + r.no + ' · ' + r.reason, by: r.createdBy, c: 'warn' }));
  (p.cancels || []).forEach(c => ev.push({ d: c.date, o: 3, t: 'Cancelled ' + qty(c.lines.reduce((a, l) => a + l.qty, 0)) + ' qty · ' + c.reason, by: c.by, c: 'bad' }));
  if (p.status === 'Completed') ev.push({ d: (p.updatedAt || '').slice(0, 10) || today(), o: 4, t: 'Order completed. All material received.', by: '', c: 'good' });
  return ev.sort((a, b) => (a.d + a.o).localeCompare(b.d + b.o));
}
/* order view: Receive / Cancel / Return buttons appear only when opened from the Receiving page (acts = true) */
function showPO(id, acts) {
  const p = byId('pos', id), s = poStats(p), recs = DB.receipts.filter(r => r.po === id), rets = DB.preturns.filter(r => r.po === id), v = byId('vendors', p.vendor) || {};
  const foot = (acts ? (poOpen(p) && can('receiving', 'create') ? btn('poReceive', id, 'Receive material', 'pri') : '') + (p.items.some(l => l.received > l.returned) && can('preturn', 'create') ? btn('poReturn', id, 'Return material') : '') + (poOpen(p) && can('po', 'delete') ? btn('poCancel', id, 'Cancel order', 'danger') : '') : '') + (poOpen(p) && can('po', 'edit') ? btn('poEdit', id, 'Edit') : '') + btn('poCopy', id, ic('printer') + ' PO copy', 'hot');
  const pane = (k, on, h) => '<div class="vpane" data-pane="' + k + '"' + (on ? '' : ' hidden') + '>' + h + '</div>', tab = (k, l, on, n) => '<button class="' + (on ? 'on' : '') + '" data-act="vtab" data-a="' + k + '">' + l + (n != null ? '<span class="n" style="background:var(--neu)">' + n + '</span>' : '') + '</button>';
  const det = '<div class="grid g4" style="margin-bottom:14px">' + kpi('Ordered qty', qty(s.ordered), inr(s.value) + ' order value', 'k-pri') + kpi('Received', qty(s.received), inr(s.recvValue) + ' received', 'k-good') + kpi('Pending', qty(s.pending), inr(s.pendValue) + ' to receive', 'k-warn') + kpi('Returned / cancelled', qty(s.returned) + ' / ' + qty(s.cancelled), inr(s.retValue) + ' returned', 'k-bad') + '</div>' +
    kv([['Vendor', nm('vendors', p.vendor)], ['Vendor GSTIN', v.gst], ['PO date', fmtDate(p.date)], ['Deliver to', p.wh ? nm('warehouses', p.wh) : ''], ['Payment terms', ptName(p.payTerms)], ['Created by', p.createdBy], ['Remarks', p.remarks]]) + (p.cancelReason ? '<p class="small" style="color:var(--bad)"><b>Last cancel reason:</b> ' + esc(p.cancelReason) + '</p>' : '');
  const itm = linesTable(['Item', 'Unit', 'Delivery', 'Ordered', 'Received', 'Cancelled', 'Pending', 'Returned', 'Rate', 'Tax %', 'Amount'], p.items.map(l => [esc(itemLbl(l.item)) + (l.desc ? '<br><span class="muted small">' + esc(l.desc) + '</span>' : ''), esc(unitOf(l.item)), fmtDate(l.exp) + lateBadge(l.exp, pendQ(l, l.received) > 0 && poOpen(p)), qty(l.qty), '<b class="pos">' + qty(l.received) + '</b>', N(l.cancelled) ? '<span class="neg">' + qty(l.cancelled) + '</span>' : '0', '<b>' + qty(pendQ(l, l.received)) + '</b>', l.returned ? '<span class="neg">' + qty(l.returned) + '</span>' : '0', inr(l.rate), N(l.taxPct) + '%', inr(l.qty * N(l.rate) * (1 + N(l.taxPct) / 100))]), [3, 4, 5, 6, 7, 8, 9, 10], ['Total', '', '', qty(s.ordered), qty(s.received), qty(s.cancelled), qty(s.pending), qty(s.returned), '', '', inr(s.value)]);
  const rc = recs.length ? linesTable(['Receipt', 'Date', 'Challan', 'Qty', 'Transport', 'Status'], recs.map(r => ['<a href="#" data-act="grnView" data-a="' + r.id + '" class="mono">' + esc(r.no) + '</a>', fmtDate(r.date), esc(r.challan), qty(sumQty(r.lines)), r.transport && r.transport.yes ? inr(r.transport.amount) : '—', badge(r.status)]), [3, 4]) : '<div class="empty">Nothing received yet.</div>';
  const rt = rets.length ? linesTable(['Return', 'Date', 'Reason', 'Qty', 'Status'], rets.map(r => ['<a href="#" data-act="retView" data-a="' + r.id + '" class="mono">' + esc(r.no) + '</a>', fmtDate(r.date), esc(r.reason), qty(sumQty(r.lines)), badge(r.status)]), [3]) : '<div class="empty">No returns.</div>';
  const tl = '<div class="tl">' + poTimeline(p).map(e => '<div class="ev ' + e.c + '"><b>' + esc(e.t) + '</b><small>' + fmtDate(e.d) + (e.by ? ' · ' + esc(e.by) : '') + '</small></div>').join('') + '</div>';
  openView('Purchase order ' + esc(p.no) + ' ' + badge(p.status), '<div class="vt"><div class="tabs" role="tablist" style="margin-top:0">' + tab('det', 'Details', true) + tab('itm', 'Items', false, p.items.length) + tab('rc', 'Receiving', false, recs.length) + tab('rt', 'Returns', false, rets.length) + tab('tl', 'Timeline', false) + '</div>' + pane('det', true, det) + pane('itm', false, itm) + pane('rc', false, rc) + pane('rt', false, rt) + pane('tl', false, tl) + '</div>', foot, 1040);
}
ACT.poView = id => { closeAllOv(); showPO(id, false); }; ACT.poViewR = id => { closeAllOv(); showPO(id, true); };

/* ---------- receive material ---------- */
function recvForm(poId) {
  need('receiving', 'create'); const p = byId('pos', poId); if (!p || !poOpen(p)) throw new Error('This PO is not open for receiving');
  openForm({
    title: 'Receive material · ' + p.no, wide: true, note: 'Vendor: <b>' + esc(nm('vendors', p.vendor)) + '</b>. Enter only the quantity received now. Stock increases immediately.',
    values: { po: p.id, date: today(), tr: 'No', wh: p.wh || defWh(p.items[0].item) || (optWh()[0] || {}).v, lines: poLinesFor(p) },
    fields: [{ n: 'date', l: 'Receiving date', t: 'date', req: true }, { n: 'challan', l: 'Challan / invoice no.', t: 'text', req: true }, { n: 'vehicle', l: 'Vehicle no.', t: 'text' }, { n: 'wh', l: 'Store in warehouse', t: 'select', req: true, noblank: true, opts: optWh }].concat(transportFields(), [{ n: 'remarks', l: 'Remarks', t: 'text' }, { n: 'att', l: 'Attachments (challan, invoice, photos) optional', t: 'files' },
      { n: 'lines', l: 'Items', t: 'lines', fixed: true, foot: lineFoot, cols: [{ n: 'itemL', l: 'Item', t: 'text-ro' }, { n: 'unit', l: 'Unit', t: 'text-ro' }, { n: 'ord', l: 'PO qty', t: 'text-ro' }, { n: 'rec', l: 'Received so far', t: 'text-ro' }, { n: 'can', l: 'Cancelled', t: 'text-ro' }, { n: 'pend', l: 'Pending', t: 'text-ro' }, { n: 'now', l: 'Receive now', t: 'number', w: '16%' }] }]),
    onSubmit: v => { v.po = p.id; run(() => saveReceipt(v), 'Material received and stock updated'); }
  });
}
ACT.poReceive = id => { closeAllOv(); recvForm(id); };
ACT.grnView = id => {
  const r = byId('receipts', id);
  openView('Receipt ' + esc(r.no) + ' ' + badge(r.status), kv([['Purchase order', r.poNo], ['Vendor', nm('vendors', r.vendor)], ['Date', fmtDate(r.date)], ['Challan / invoice', r.challan], ['Vehicle', r.vehicle], ['Warehouse', nm('warehouses', r.wh)]].concat(transportKV(r.transport), [['Attachments', attChips(r.att), 1], ['Received by', r.createdBy], ['Remarks', r.remarks]])) + (r.cancelReason ? '<p class="small" style="color:var(--bad)"><b>Cancelled:</b> ' + esc(r.cancelReason) + '</p>' : '') + '<div class="sec">Items</div>' + linesTable(['Item', 'Unit', 'Received qty', 'Rate', 'Value'], r.lines.map(l => [esc(itemLbl(l.item)), esc(unitOf(l.item)), qty(l.qty), inr(l.rate), inr(l.qty * l.rate)]), [2, 3, 4]),
    (r.status === 'Posted' && can('receiving', 'delete') ? btn('grnCancel', id, 'Cancel receipt', 'danger') : '') + btn('grnPDF', id, ic('printer') + ' PDF'));
};
ACT.grnPDF = id => { const r = byId('receipts', id); docPDF({ title: 'Goods Receipt Note', no: r.no, meta: [['Vendor', nm('vendors', r.vendor)], ['PO', r.poNo], ['Date', fmtDate(r.date)], ['Challan', r.challan], ['Warehouse', nm('warehouses', r.wh)], ['Vehicle', r.vehicle]], head: ['Item', 'Unit', 'Received qty'], body: r.lines.map(l => [itemLbl(l.item), unitOf(l.item), qty(l.qty)]), totals: [['Total quantity', qty(sumQty(r.lines))]] }); };
ACT.grnCancel = id => { closeAllOv(); const r = byId('receipts', id); cancelForm({ mod: 'receiving', title: 'Cancel receipt ' + r.no, note: 'Received stock is reversed in the ledger and the PO pending quantity comes back.', fn: v => cancelReceipt(id, v), done: 'Receipt cancelled' }); };

/* ---------- purchase return ---------- */
function retForm(poId) {
  need('preturn', 'create');
  const cands = () => DB.pos.filter(p => p.items.some(l => l.received - l.returned > 0)).map(p => ({ v: p.id, l: p.no + ' · ' + nm('vendors', p.vendor) }));
  if (!cands().length) throw new Error('No received material is available to return yet.');
  const p0 = poId ? byId('pos', poId) : null;
  openForm({
    title: 'Return material to vendor', wide: true, note: 'Returned material leaves stock immediately. You can return only what was received.',
    values: { po: p0 ? p0.id : '', date: today(), wh: (optWh()[0] || {}).v, lines: p0 ? poLinesFor(p0) : [] },
    fields: [{ n: 'po', l: 'Purchase order', t: 'select', req: true, opts: cands, onChange: (v, rows) => { const p = byId('pos', v.po); rows.lines = p ? poLinesFor(p) : []; } }, { n: 'date', l: 'Return date', t: 'date', req: true }, { n: 'wh', l: 'Take material out of warehouse', t: 'select', req: true, noblank: true, opts: optWh }, { n: 'reason', l: 'Reason', t: 'select', req: true, opts: () => optM('returnReasons') }, { n: 'remarks', l: 'Remarks', t: 'text', full: true },
      { n: 'lines', l: 'Items', t: 'lines', fixed: true, foot: lineFoot, cols: [{ n: 'itemL', l: 'Item', t: 'text-ro' }, { n: 'unit', l: 'Unit', t: 'text-ro' }, { n: 'rec', l: 'Received', t: 'text-ro' }, { n: 'ret', l: 'Already returned', t: 'text-ro' }, { n: 'max', l: 'Can return', t: 'text-ro' }, { n: 'now', l: 'Return now', t: 'number', w: '16%' }] }],
    onSubmit: v => { run(() => savePurchaseReturn(v), 'Return posted and stock reduced'); }
  });
}
ACT.poReturn = id => { closeAllOv(); retForm(id); }; ACT.retNew = () => retForm();
ACT.retView = id => {
  const r = byId('preturns', id);
  openView('Purchase return ' + esc(r.no) + ' ' + badge(r.status), kv([['Purchase order', r.poNo], ['Vendor', nm('vendors', r.vendor)], ['Date', fmtDate(r.date)], ['Reason', r.reason], ['Warehouse', nm('warehouses', r.wh)], ['Remarks', r.remarks]]) + '<div class="sec">Items</div>' + linesTable(['Item', 'Unit', 'Returned qty', 'Value'], r.lines.map(l => [esc(itemLbl(l.item)), esc(unitOf(l.item)), qty(l.qty), inr(l.qty * l.rate)]), [2, 3]), r.status === 'Posted' && can('preturn', 'delete') ? btn('retCancel', id, 'Cancel return', 'danger') : '');
};
ACT.retCancel = id => { closeAllOv(); const r = byId('preturns', id); cancelForm({ mod: 'preturn', title: 'Cancel return ' + r.no, note: 'The returned material comes back into stock.', fn: v => cancelPurchaseReturn(id, v), done: 'Return cancelled' }); };

/* ---------- pages ---------- */
const poCols = (mode) => [
  { label: 'Action', act: true, nosort: true, fmt: r => mode === 'rcv' ? (can('receiving', 'create') ? abtn('poReceive', r.id, 'Receive', 'pri') + ' ' : '') + abtn('poViewR', r.id, 'View') : abtn('poView', r.id, 'View', 'pri') + ' ' + abtn('poCopy', r.id, 'PO copy') },
  { label: 'PO no.', sort: r => r.p.no, fmt: r => '<a href="#" data-act="' + (mode === 'rcv' ? 'poViewR' : 'poView') + '" data-a="' + r.id + '" class="mono">' + esc(r.p.no) + '</a>', txt: r => r.p.no },
  { label: 'Date', sort: r => r.p.date, fmt: r => fmtDate(r.p.date), txt: r => r.p.date }, { label: 'Vendor', sort: r => nm('vendors', r.p.vendor), fmt: r => esc(nm('vendors', r.p.vendor)), txt: r => nm('vendors', r.p.vendor) },
  { label: 'Items', nosort: true, fmt: r => '<span class="small">' + esc(itemsText(r.p.items)) + '</span>', txt: r => itemsText(r.p.items, 9) },
  { label: 'PO qty', r: true, sort: r => r.s.ordered, fmt: r => qty(r.s.ordered), txt: r => r.s.ordered }, { label: 'Received', r: true, sort: r => r.s.received, fmt: r => '<span class="pos">' + qty(r.s.received) + '</span>', txt: r => r.s.received },
  { label: 'Pending', r: true, sort: r => r.s.pending, fmt: r => r.s.pending ? '<b>' + qty(r.s.pending) + '</b>' : '0', txt: r => r.s.pending }, { label: 'Cancelled', r: true, sort: r => r.s.cancelled, fmt: r => r.s.cancelled ? '<span class="neg">' + qty(r.s.cancelled) + '</span>' : '0', txt: r => r.s.cancelled }, { label: 'Returned', r: true, sort: r => r.s.returned, fmt: r => r.s.returned ? '<span class="neg">' + qty(r.s.returned) + '</span>' : '0', txt: r => r.s.returned },
  { label: 'Value', r: true, sort: r => r.s.value, fmt: r => inr(r.s.value), txt: r => r.s.value }, { label: 'Next delivery', sort: r => r.p.expected || '', fmt: r => fmtDate(r.p.expected) + lateBadge(r.p.expected, poOpen(r.p)), txt: r => r.p.expected }, { label: 'Status', sort: r => r.p.status, fmt: poSt, txt: r => r.p.status }];
const poFilters = [{ k: 'v', label: 'Vendor', opts: () => optVendors(), get: r => r.p.vendor }];
PAGES['/purchase/orders'] = () => pageHead('Purchase Orders', 'Create purchase orders and track every one, pending or completed. Open a PO to see items, receipts, returns and timeline.', can('po', 'create') ? btn('poNew', null, ic('plus') + ' New purchase order', 'pri') : '', 'Purchase') +
  tableHTML('po', { cols: poCols('po'), rows: poRows, search: r => r.p.no + nm('vendors', r.p.vendor) + itemsText(r.p.items, 20), filters: poFilters.concat([{ k: 's', label: 'Status', opts: () => ['Open', 'Partial', 'Completed', 'Short Closed', 'Cancelled'], get: r => r.p.status }]), export: 'Purchase Orders', mod: 'po', rowCls: r => cancelledCls(r.p), imp: 'po', emptyTitle: 'No purchase orders yet', empty: 'Create a purchase order to start buying material.' });
PAGES['/purchase/receiving'] = () => {
  const tab = tabCur('rcv', 'pend'), pend = poRows().filter(r => poOpen(r.p));
  const hist = [{ label: 'Action', act: true, nosort: true, fmt: r => abtn('grnView', r.id, 'View') + (r.status === 'Posted' && can('receiving', 'delete') ? ' ' + abtn('grnCancel', r.id, 'Cancel', 'danger') : '') }, { label: 'Receipt', k: 'no', fmt: r => '<a href="#" data-act="grnView" data-a="' + r.id + '" class="mono">' + esc(r.no) + '</a>' }, { label: 'Date', k: 'date', fmt: r => fmtDate(r.date) }, { label: 'PO no.', k: 'poNo', fmt: r => '<span class="mono">' + esc(r.poNo) + '</span>' }, { label: 'Vendor', sort: r => nm('vendors', r.vendor), fmt: r => esc(nm('vendors', r.vendor)) },
    { label: 'Items', nosort: true, fmt: r => '<span class="small">' + esc(itemsText(r.lines)) + '</span>', txt: r => itemsText(r.lines, 9) }, { label: 'Received qty', r: true, sort: r => sumQty(r.lines), fmt: r => '<b>' + qty(sumQty(r.lines)) + '</b>', txt: r => sumQty(r.lines) }, { label: 'Challan', k: 'challan' }, { label: 'Warehouse', sort: r => nm('warehouses', r.wh), fmt: r => esc(nm('warehouses', r.wh)) }, { label: 'Status', k: 'status', fmt: r => badge(r.status) }];
  return pageHead('Material Receiving', 'Receive material against purchase orders. Only the received quantity is entered here; stock updates at once.', '', 'Purchase') + pendTabs('rcv', pend.length) +
    (tab === 'pend' ? tableHTML('rcvp', { cols: poCols('rcv'), rows: () => poRows().filter(r => poOpen(r.p)), search: r => r.p.no + nm('vendors', r.p.vendor) + itemsText(r.p.items, 20), filters: poFilters, export: 'Pending Receiving', mod: 'receiving', emptyTitle: 'Nothing waiting to be received', empty: 'All purchase orders are fully received.' })
      : tableHTML('rcvh', { cols: hist, rows: () => DB.receipts, search: r => r.no + r.poNo + r.challan + nm('vendors', r.vendor), filters: [{ k: 'v', label: 'Vendor', opts: () => optVendors(), get: r => r.vendor }, { k: 's', label: 'Status', opts: () => ['Posted', 'Cancelled'], get: r => r.status }], export: 'Receiving History', mod: 'receiving', rowCls: cancelledCls, emptyTitle: 'No receipts yet', empty: 'Receive material from the Pending tab.' }));
};
PAGES['/purchase/returns'] = () => pageHead('Purchase Returns', 'Return received material to the vendor. Returned quantity is shown on the PO and removed from stock.', can('preturn', 'create') ? btn('retNew', null, ic('plus') + ' New return', 'pri') : '', 'Purchase') +
  tableHTML('prn', { cols: [{ label: 'Action', act: true, nosort: true, fmt: r => abtn('retView', r.id, 'View') + (r.status === 'Posted' && can('preturn', 'delete') ? ' ' + abtn('retCancel', r.id, 'Cancel', 'danger') : '') }, { label: 'Return', k: 'no', fmt: r => '<a href="#" data-act="retView" data-a="' + r.id + '" class="mono">' + esc(r.no) + '</a>' }, { label: 'Date', k: 'date', fmt: r => fmtDate(r.date) }, { label: 'PO no.', k: 'poNo', fmt: r => '<span class="mono">' + esc(r.poNo) + '</span>' }, { label: 'Vendor', sort: r => nm('vendors', r.vendor), fmt: r => esc(nm('vendors', r.vendor)) }, { label: 'Items', nosort: true, fmt: r => '<span class="small">' + esc(itemsText(r.lines)) + '</span>', txt: r => itemsText(r.lines, 9) }, { label: 'Returned qty', r: true, sort: r => sumQty(r.lines), fmt: r => '<b class="neg">' + qty(sumQty(r.lines)) + '</b>', txt: r => sumQty(r.lines) }, { label: 'Value', r: true, sort: r => r.lines.reduce((s, l) => s + l.qty * l.rate, 0), fmt: r => inr(r.lines.reduce((s, l) => s + l.qty * l.rate, 0)), txt: r => r.lines.reduce((s, l) => s + l.qty * l.rate, 0) }, { label: 'Reason', k: 'reason' }, { label: 'Status', k: 'status', fmt: r => badge(r.status) }], rows: () => DB.preturns, search: r => r.no + r.poNo + r.reason + nm('vendors', r.vendor), export: 'Purchase Returns', mod: 'preturn', rowCls: cancelledCls, emptyTitle: 'No returns yet', empty: 'Returns you post will be listed here.' });

/* ---------- purchase dashboard (the purchase report) ---------- */
const PD = { vendor: '' };
document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.pd) { PD[e.target.dataset.pd] = e.target.value; render(); } });
PAGES['/purchase'] = () => {
  const B = mkBuckets(DF.from, DF.to), pos = DB.pos.filter(p => inDF(p.date) && p.status !== 'Cancelled' && (!PD.vendor || p.vendor === PD.vendor)), all = pos.map(p => ({ p, s: poStats(p) })), sum = k => r3(all.reduce((s, x) => s + x.s[k], 0));
  const vend = {}, itm = {};
  all.forEach(x => { const v = vend[x.p.vendor] = vend[x.p.vendor] || { id: x.p.vendor, n: 0, o: 0, r: 0, pe: 0, t: 0, v: 0 }; v.n++; v.o += x.s.ordered; v.r += x.s.received; v.pe += x.s.pending; v.t += x.s.returned; v.v += x.s.value; x.p.items.forEach(l => { const i = itm[l.item] = itm[l.item] || { id: l.item, o: 0, r: 0, pe: 0, t: 0, v: 0 }; const rate = N(l.rate) * (1 + N(l.taxPct) / 100); i.o += l.qty; i.r += l.received; i.t += l.returned; i.pe += pendQ(l, l.received); i.v += l.qty * rate; }); });
  const flt = '<label class="small muted">Vendor <select data-pd="vendor"><option value="">All vendors</option>' + optVendors().map(o => '<option value="' + o.v + '"' + (PD.vendor === o.v ? ' selected' : '') + '>' + esc(o.l) + '</option>').join('') + '</select></label>';
  const chart = barChart(B.map(b => b.label), [{ name: 'PO value', data: B.map(b => pos.filter(p => p.date >= b.from && p.date <= b.to).reduce((s, p) => s + poStats(p).value, 0)), color: 'var(--c1)' }, { name: 'Received value', data: B.map(b => DB.receipts.filter(r => r.status === 'Posted' && r.date >= b.from && r.date <= b.to && (!PD.vendor || r.vendor === PD.vendor)).reduce((s, r) => s + r.lines.reduce((a, l) => a + l.qty * N(l.rate), 0), 0)), color: 'var(--c3)' }], { fmt: v => inrS(v).replace('₹', '') });
  const cancelled = DB.pos.filter(p => inDF(p.date) && p.status === 'Cancelled' && (!PD.vendor || p.vendor === PD.vendor)).length, sc = all.filter(x => x.p.status === 'Short Closed').length;
  const pendList = all.filter(x => poOpen(x.p)).sort((a, b) => (a.p.expected || '9').localeCompare(b.p.expected || '9')).slice(0, 8);
  return pageHead('Purchase Dashboard', 'Purchase report: how many POs were made, what is received, pending and returned.', can('po', 'create') ? btn('poNew', null, ic('plus') + ' New purchase order', 'pri') : '', 'Purchase') + dfBar(flt) +
    '<div class="grid g4">' + kpi('Total POs', all.length, inr(sum('value')) + ' order value', 'k-pri', '/purchase/orders') + kpi('Received qty', qty(sum('received')), inr(sum('recvValue')) + ' received value', 'k-good', '/purchase/receiving') + kpi('Pending qty', qty(sum('pending')), inr(sum('pendValue')) + ' pending value', 'k-warn', '/purchase/receiving') + kpi('Returned qty', qty(sum('returned')), inr(sum('retValue')) + ' returned value', 'k-bad', '/purchase/returns') + '</div>' +
    '<div class="grid g4" style="margin-top:14px">' + kpi('Open POs', all.filter(x => poOpen(x.p)).length, 'waiting for material', 'k-warn', '/purchase/orders') + kpi('Completed POs', all.filter(x => x.p.status === 'Completed').length, 'fully received', 'k-good') + kpi('Short closed POs', sc, 'balance cancelled', 'k-bad') + kpi('Cancelled POs', cancelled, 'not counted above', 'k-bad') + '</div>' +
    '<div class="grid gt" style="margin-top:14px"><div class="card"><div class="ch"><h3>PO value vs received value</h3></div><div class="cb">' + chart + '</div></div><div class="card"><div class="ch"><h3>Top vendors by value</h3></div><div class="cb">' + hbars(Object.values(vend).sort((a, b) => b.v - a.v).slice(0, 6).map(v => ({ l: nm('vendors', v.id), v: v.v })), inrS) + '</div></div></div>' +
    '<div class="sec">Vendor-wise report</div>' + tableHTML('pdv', { cols: [{ label: 'Vendor', sort: r => nm('vendors', r.id), fmt: r => '<b>' + esc(nm('vendors', r.id)) + '</b>', txt: r => nm('vendors', r.id) }, { label: 'POs', r: true, k: 'n' }, { label: 'PO qty', r: true, sort: r => r.o, fmt: r => qty(r.o), txt: r => r.o }, { label: 'Received', r: true, sort: r => r.r, fmt: r => '<span class="pos">' + qty(r.r) + '</span>', txt: r => r.r }, { label: 'Pending', r: true, sort: r => r.pe, fmt: r => qty(r.pe), txt: r => r.pe }, { label: 'Returned', r: true, sort: r => r.t, fmt: r => qty(r.t), txt: r => r.t }, { label: 'Value ₹', r: true, sort: r => r.v, fmt: r => inr(r.v), txt: r => r2(r.v) }], rows: () => Object.values(vend), export: 'Purchase Vendor-wise Report', mod: 'pdash', pageSize: 8, emptyTitle: 'No purchase orders in this period' }) +
    '<div class="sec">Item-wise report</div>' + tableHTML('pdi', { cols: [{ label: 'Item', sort: r => itemLbl(r.id), fmt: r => esc(itemLbl(r.id)), txt: r => itemLbl(r.id) }, { label: 'Unit', fmt: r => esc(unitOf(r.id)), txt: r => unitOf(r.id) }, { label: 'PO qty', r: true, sort: r => r.o, fmt: r => qty(r.o), txt: r => r.o }, { label: 'Received', r: true, sort: r => r.r, fmt: r => '<span class="pos">' + qty(r.r) + '</span>', txt: r => r.r }, { label: 'Pending', r: true, sort: r => r.pe, fmt: r => qty(r.pe), txt: r => r.pe }, { label: 'Returned', r: true, sort: r => r.t, fmt: r => qty(r.t), txt: r => r.t }, { label: 'Value ₹', r: true, sort: r => r.v, fmt: r => inr(r.v), txt: r => r2(r.v) }], rows: () => Object.values(itm), export: 'Purchase Item-wise Report', mod: 'pdash', pageSize: 8, emptyTitle: 'No purchase orders in this period' }) +
    '<div class="sec">Pending purchase orders</div><div class="card"><div class="tw"><table class="t"><thead><tr><th>Action</th><th>PO no.</th><th>Vendor</th><th class="r">PO qty</th><th class="r">Received</th><th class="r">Pending</th><th>Expected</th></tr></thead><tbody>' + (pendList.length ? pendList.map(x => '<tr><td class="act">' + (can('receiving', 'create') ? abtn('poReceive', x.p.id, 'Receive', 'pri') : '') + '</td><td><a href="#" data-act="poViewR" data-a="' + x.p.id + '" class="mono">' + esc(x.p.no) + '</a></td><td>' + esc(nm('vendors', x.p.vendor)) + '</td><td class="r">' + qty(x.s.ordered) + '</td><td class="r">' + qty(x.s.received) + '</td><td class="r"><b>' + qty(x.s.pending) + '</b></td><td>' + fmtDate(x.p.expected) + lateBadge(x.p.expected, true) + '</td></tr>').join('') : '<tr><td colspan="7" class="empty">No pending purchase orders</td></tr>') + '</tbody></table></div></div>';
};

/* --- po_doc.js --- */
/* ===================== Purchase order copy: A4 preview and PDF ===================== */
function inrWords(n) {
  n = r2(N(n)); const rs = Math.floor(n), ps = Math.round((n - rs) * 100);
  const a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'], b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const two = x => x < 20 ? a[x] : b[Math.floor(x / 10)] + (x % 10 ? ' ' + a[x % 10] : ''), three = x => (x >= 100 ? a[Math.floor(x / 100)] + ' Hundred' + (x % 100 ? ' ' : '') : '') + (x % 100 ? two(x % 100) : '');
  const cr = Math.floor(rs / 1e7), lk = Math.floor(rs / 1e5) % 100, th = Math.floor(rs / 1e3) % 100, h = rs % 1000; let w = '';
  if (cr) w += three(cr) + ' Crore '; if (lk) w += two(lk) + ' Lakh '; if (th) w += two(th) + ' Thousand '; if (h) w += three(h);
  return 'Rupees ' + (w.trim() || 'Zero') + (ps ? ' and ' + two(ps) + ' Paise' : '') + ' Only';
}
/* one document builder for purchase orders and sales orders, so the preview and the PDF always agree */
function poDocData(p, kind) {
  const SO = kind === 'so', S = DB.settings, v = SO ? (byId('customers', p.customer) || {}) : (byId('vendors', p.vendor) || {}), w = !SO && p.wh ? byId('warehouses', p.wh) : null;
  const lines = p.items.map((l, i) => { const base = r2(l.qty * N(l.rate)), tax = r2(base * N(l.taxPct) / 100), it = byId('items', l.item) || {}; return { n: i + 1, name: it.name || '', code: it.code || '', desc: l.desc || '', hsn: it.hsn || '', unit: unitOf(l.item), qty: l.qty, rate: N(l.rate), taxPct: N(l.taxPct), base, tax, amt: r2(base + tax), exp: l.exp || '' }; });
  const sub = r2(lines.reduce((s, l) => s + l.base, 0)), tax = r2(lines.reduce((s, l) => s + l.tax, 0)), total = r2(sub + tax);
  const cs = String(S.gst || '').slice(0, 2), vs = String(v.gst || '').slice(0, 2), intra = cs && vs && cs === vs, inter = cs && vs && cs !== vs;
  const taxRows = intra ? [['CGST', r2(tax / 2)], ['SGST', r2(tax - r2(tax / 2))]] : inter ? [['IGST', tax]] : [['GST', tax]];
  return { SO, S, v, w, lines, sub, tax, total, taxRows, words: inrWords(total), co: { name: S.company || 'SAI ENTERPRISES', address: S.address || '', gst: S.gst || '', phone: S.phone || '', email: S.email || '' } };
}
function poDocHTML(p, kind) {
  const d = poDocData(p, kind), SO = d.SO, v = d.v, co = d.co, e = esc;
  const metaItem = (l, x) => '<div><small>' + l + '</small><b>' + (x ? e(x) : '—') + '</b></div>';
  return '<div class="podoc"><div class="pd-head"><img class="pd-logo" src="' + LOGO + '" alt="">' +
    '<div class="pd-co"><b>' + e(co.name) + '</b>' + (co.address ? '<span>' + e(co.address) + '</span>' : '<span class="pd-miss">Company address not set (Settings → Company)</span>') + '<span>' + (co.gst ? 'GSTIN: ' + e(co.gst) : '<i class="pd-miss">GSTIN not set</i>') + (co.phone ? ' · Phone: ' + e(co.phone) : '') + (co.email ? ' · ' + e(co.email) : '') + '</span></div></div>' +
    '<div class="pd-title"><span>' + (SO ? 'SALES ORDER' : 'PURCHASE ORDER') + '</span><em class="' + (p.status === 'Cancelled' ? 'x' : '') + '">' + e(p.status) + '</em></div>' +
    '<div class="pd-meta">' + metaItem(SO ? 'Order number' : 'PO number', p.no) + metaItem(SO ? 'Order date' : 'PO date', fmtDate(p.date)) + metaItem('Payment terms', ptName(p.payTerms)) + (SO ? metaItem('Customer PO no.', p.custPo) : '') + '</div>' +
    '<div class="pd-parties"><div><h5>' + (SO ? 'Customer' : 'Vendor') + '</h5><b>' + e(v.name || '') + '</b><span>' + e([v.address, v.city].filter(Boolean).join(', ')) + '</span><span>GSTIN: ' + e(v.gst || '—') + '</span><span>Phone: ' + e(v.phone || '—') + (v.contact ? ' · Attn: ' + e(v.contact) : '') + '</span></div>' +
    '<div><h5>' + (SO ? 'Supplier' : 'Deliver to') + '</h5><b>' + e(SO ? co.name : (d.w ? d.w.name : co.name)) + '</b><span>' + e(co.address || '') + '</span><span>' + (SO ? 'GSTIN: ' + e(co.gst || '—') + (co.phone ? ' · Phone: ' + e(co.phone) : '') : 'Please quote the PO number on your challan and invoice.') + '</span></div></div>' +
    '<div class="pd-tw"><table class="pd-items"><thead><tr><th>#</th><th>Item and description</th><th>HSN</th><th>Unit</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Tax %</th><th>Delivery</th><th class="r">Amount</th></tr></thead><tbody>' +
    d.lines.map(l => '<tr><td>' + l.n + '</td><td><b>' + e(l.code + ' · ' + l.name) + '</b>' + (l.desc ? '<br><span class="pd-d">' + e(l.desc) + '</span>' : '') + '</td><td>' + e(l.hsn || '—') + '</td><td>' + e(l.unit) + '</td><td class="r">' + qty(l.qty) + '</td><td class="r">' + inr(l.rate) + '</td><td class="r">' + l.taxPct + '%</td><td>' + (l.exp ? fmtDate(l.exp) : '—') + '</td><td class="r">' + inr(l.amt) + '</td></tr>').join('') + '</tbody></table></div>' +
    '<div class="pd-tot"><div class="pd-words"><small>Amount in words</small><b>' + e(d.words) + '</b></div><table><tr><td>Subtotal</td><td class="r">' + inr(d.sub) + '</td></tr>' + d.taxRows.map(t => '<tr><td>' + t[0] + '</td><td class="r">' + inr(t[1]) + '</td></tr>').join('') + '<tr class="gt"><td>Grand total</td><td class="r">' + inr(d.total) + '</td></tr></table></div>' +
    (p.terms ? '<div class="pd-terms"><h5>Terms and conditions</h5><pre>' + e(p.terms) + '</pre></div>' : '') + (p.remarks ? '<div class="pd-terms"><h5>Remarks</h5><pre>' + e(p.remarks) + '</pre></div>' : '') +
    '<div class="pd-sign"><div><span></span>Prepared by<br><b>' + e(p.createdBy || '') + '</b></div><div><span></span>Checked and approved by</div><div><span></span>For ' + e(co.name) + '<br><b>Authorised signatory</b></div></div><p class="pd-foot">This is a computer generated ' + (SO ? 'sales order' : 'purchase order') + '.</p></div>';
}
ACT.poCopy = id => { const p = byId('pos', id); closeAllOv(); openView('Purchase order copy · ' + esc(p.no), '<div class="pd-wrap">' + poDocHTML(p, 'po') + '</div>', btn('poView', id, 'Order details') + btn('poPDF', id, ic('download') + ' Download PDF', 'hot'), 900); };
function orderPDF(p, kind) {
  const d = poDocData(p, kind), SO = d.SO, t = s => String(s == null ? '' : s).replace(/₹/g, 'Rs. ').replace(/·/g, '-');
  if (!(window.jspdf && window.jspdf.jsPDF)) { toast('The PDF library did not load. Check your internet connection and try again.', 'err'); return; }
  const doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' }), pw = doc.internal.pageSize.getWidth(), ph = doc.internal.pageSize.getHeight(), M = 36, W = pw - 2 * M;
  const ind = [43, 58, 150], navy = [20, 28, 85], red = [220, 38, 38], org = [240, 138, 0], amb = [245, 180, 0], ink = [25, 30, 60], mute = [110, 116, 145];
  const co = d.co; let y = 30;
  try { doc.addImage(LOGO, 'JPEG', M, y, 104, 52); } catch (e) { doc.setFontSize(18); doc.setTextColor.apply(doc, red); doc.text('Sai', M, y + 30); }
  doc.setTextColor.apply(doc, navy); doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.text(t(co.name), pw - M, y + 12, { align: 'right' });
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor.apply(doc, mute); let cy = y + 26;
  doc.splitTextToSize(t(co.address || 'Company address: add it in Settings'), 280).forEach(l => { doc.text(l, pw - M, cy, { align: 'right' }); cy += 11; });
  doc.text(t((co.gst ? 'GSTIN: ' + co.gst : 'GSTIN: not set') + (co.phone ? '  |  Phone: ' + co.phone : '') + (co.email ? '  |  ' + co.email : '')), pw - M, cy, { align: 'right' });
  y = 98; doc.setFillColor.apply(doc, navy); doc.rect(M, y, W, 26, 'F'); doc.setFillColor.apply(doc, red); doc.rect(M, y + 26, W * .4, 3, 'F'); doc.setFillColor.apply(doc, org); doc.rect(M + W * .4, y + 26, W * .35, 3, 'F'); doc.setFillColor.apply(doc, amb); doc.rect(M + W * .75, y + 26, W * .25, 3, 'F');
  doc.setTextColor(255); doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.text(SO ? 'SALES ORDER' : 'PURCHASE ORDER', M + 12, y + 17.5); doc.setFontSize(9); doc.text(t(p.status.toUpperCase()), pw - M - 12, y + 17, { align: 'right' });
  y += 46; const meta = [[SO ? 'Order number' : 'PO number', p.no], [SO ? 'Order date' : 'PO date', fmtDate(p.date)], ['Payment terms', ptName(p.payTerms)]].concat(SO && p.custPo ? [['Customer PO no.', p.custPo]] : []);
  meta.forEach((m, i) => { const x = M + (i % 3) * (W / 3), yy = y + Math.floor(i / 3) * 30; doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); doc.setTextColor.apply(doc, mute); doc.text(t(m[0].toUpperCase()), x, yy); doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor.apply(doc, ink); doc.text(t(m[1] || '-'), x, yy + 13); });
  y += (meta.length > 3 ? 70 : 40); const bw = (W - 14) / 2, bh = 88, v = d.v;
  const box = (x, title, lines) => { doc.setDrawColor(210, 214, 230); doc.setFillColor(246, 247, 253); doc.roundedRect(x, y, bw, bh, 5, 5, 'FD'); doc.setFont('helvetica', 'bold'); doc.setFontSize(8); doc.setTextColor.apply(doc, ind); doc.text(title, x + 10, y + 15); doc.setFontSize(10.5); doc.setTextColor.apply(doc, ink); doc.text(t(lines[0]), x + 10, y + 30); doc.setFont('helvetica', 'normal'); doc.setFontSize(8.8); doc.setTextColor(70, 76, 105); let ly = y + 43; lines.slice(1).forEach(l => { doc.splitTextToSize(t(l), bw - 20).slice(0, 2).forEach(z => { doc.text(z, x + 10, ly); ly += 11; }); }); };
  box(M, SO ? 'CUSTOMER' : 'VENDOR', [v.name || '', [v.address, v.city].filter(Boolean).join(', '), 'GSTIN: ' + (v.gst || '-'), 'Phone: ' + (v.phone || '-') + (v.contact ? '   Attn: ' + v.contact : '')]);
  box(M + bw + 14, SO ? 'SUPPLIER' : 'DELIVER TO', [SO ? co.name : (d.w ? d.w.name : co.name), co.address || '', SO ? 'GSTIN: ' + (co.gst || '-') + (co.phone ? '   Phone: ' + co.phone : '') : 'Quote the PO number on your challan and invoice.']);
  y += bh + 14;
  doc.autoTable({ startY: y, margin: { left: M, right: M, bottom: 60 }, head: [['#', 'Item and description', 'HSN', 'Unit', 'Qty', 'Rate', 'Tax %', 'Delivery', 'Amount']], theme: 'grid',
    body: d.lines.map(l => [l.n, t(l.code + ' - ' + l.name) + (l.desc ? '\n' + t(l.desc) : ''), l.hsn || '-', l.unit, qty(l.qty), t(inr(l.rate)), l.taxPct + '%', l.exp ? fmtDate(l.exp) : '-', t(inr(l.amt))]),
    styles: { fontSize: 8.2, cellPadding: 4, textColor: ink, lineColor: [215, 219, 235], lineWidth: .5, valign: 'middle' }, headStyles: { fillColor: ind, textColor: 255, fontStyle: 'bold', halign: 'left' }, alternateRowStyles: { fillColor: [246, 247, 253] },
    columnStyles: { 0: { cellWidth: 22 }, 2: { cellWidth: 40 }, 3: { cellWidth: 30 }, 4: { halign: 'right', cellWidth: 40 }, 5: { halign: 'right', cellWidth: 54 }, 6: { halign: 'right', cellWidth: 34 }, 7: { cellWidth: 54 }, 8: { halign: 'right', cellWidth: 80, fontStyle: 'bold' } },
    didParseCell: h => { if (h.section === 'head' && (h.column.index >= 4 && h.column.index !== 7)) h.cell.styles.halign = 'right'; } });
  y = doc.lastAutoTable.finalY + 14; const need = h => { if (y + h > ph - 64) { doc.addPage(); y = 44; } };
  need(110); const tx = pw - M - 200; doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor.apply(doc, mute); doc.text('AMOUNT IN WORDS', M, y + 8); doc.setFont('helvetica', 'bold'); doc.setFontSize(9.5); doc.setTextColor.apply(doc, ink); doc.splitTextToSize(t(d.words), tx - M - 20).forEach((l, i) => doc.text(l, M, y + 22 + i * 12));
  let ty = y + 8; const trow = (l, x, bold) => { doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(bold ? 11 : 9.5); doc.setTextColor.apply(doc, bold ? navy : ink); doc.text(l, tx, ty); doc.text(t(inr(x)), pw - M, ty, { align: 'right' }); ty += bold ? 16 : 14; };
  trow('Subtotal', d.sub); d.taxRows.forEach(r => trow(r[0], r[1])); doc.setDrawColor.apply(doc, ind); doc.setLineWidth(1); doc.line(tx, ty - 8, pw - M, ty - 8); ty += 4; trow('Grand total', d.total, true);
  y = Math.max(ty, y + 50) + 12;
  const block = (title, text) => { if (!text) return; const ls = doc.splitTextToSize(t(text), W); need(24 + ls.length * 11); doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5); doc.setTextColor.apply(doc, ind); doc.text(title, M, y); y += 12; doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(70, 76, 105); ls.forEach(l => { doc.text(l, M, y); y += 11; }); y += 8; };
  block('TERMS AND CONDITIONS', p.terms); block('REMARKS', p.remarks);
  need(90); y += 36; doc.setDrawColor(150, 156, 185); doc.setLineWidth(.6); const sw = (W - 40) / 3;
  [['Prepared by', p.createdBy || ''], ['Checked and approved by', ''], ['For ' + co.name, 'Authorised signatory']].forEach((s, i) => { const x = M + i * (sw + 20); doc.line(x, y, x + sw, y); doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor.apply(doc, mute); doc.text(t(s[0]), x, y + 12); if (s[1]) { doc.setFont('helvetica', 'bold'); doc.setTextColor.apply(doc, ink); doc.text(t(s[1]), x, y + 24); } });
  const n = doc.getNumberOfPages(); for (let i = 1; i <= n; i++) { doc.setPage(i); doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); doc.setTextColor.apply(doc, mute); doc.text(t('This is a computer generated ' + (SO ? 'sales order' : 'purchase order') + '  |  ' + p.no), M, ph - 24); doc.text('Page ' + i + ' of ' + n, pw - M, ph - 24, { align: 'right' }); doc.setFillColor.apply(doc, org); doc.rect(0, ph - 6, pw, 6, 'F'); doc.setFillColor.apply(doc, red); doc.rect(0, ph - 6, pw * .35, 6, 'F'); }
  saveFile(String(p.no).replace(/[^A-Za-z0-9-]/g, '_') + '.pdf', doc.output('blob'));
}
ACT.poPDF = id => orderPDF(byId('pos', id), 'po');
ACT.soPDF = id => orderPDF(byId('sos', id), 'so');

/* --- pages_sales.js --- */
/* ===================== Sales: dashboard, orders, dispatch, returns ===================== */
const soRows = () => DB.sos.map(s => ({ id: s.id, s, t: soStats(s) }));
const soOpen = s => s.status === 'Open' || s.status === 'Partial';
const soLinesFor = s => s.items.map(l => ({ item: l.item, itemL: itemLbl(l.item), unit: unitOf(l.item), ord: qty(l.qty), disp: qty(l.dispatched), can: qty(N(l.cancelled)), pend: qty(pendQ(l, l.dispatched)), ret: qty(l.returned), max: qty(l.dispatched - l.returned), stock: qty(onHand(l.item)), now: '' }));
const soFilesHTML = files => (files || []).length ? '<div class="chips">' + files.map(f => f.data ? '<a class="chip" href="' + esc(f.data) + '" download="' + esc(f.name) + '">' + esc(f.name) + '</a>' : '<span class="chip" title="File content was not stored">' + esc(f.name) + '</span>').join('') + '</div>' : '<span class="muted">No SO copy attached</span>';

function soForm(id) {
  need('so', id ? 'edit' : 'create'); const s = id ? byId('sos', id) : null; if (s && !soOpen(s)) throw new Error('Only open sales orders can be edited');
  const amt = r => N(r.qty) * N(r.rate) * (1 + N(r.taxPct) / 100);
  openForm({
    title: s ? 'Edit sales order ' + s.no : 'New sales order (order received)', wide: true, note: 'Enter the order received from the customer. Pick the category on each line, then the item. Delivery date is item-wise. Dispatch is made against this order.',
    values: s ? { customer: s.customer, custPo: s.custPo, payTerms: s.payTerms, remarks: s.remarks, att: s.att || [], items: s.items.map(l => Object.assign({}, l, { cat: (byId('items', l.item) || {}).type || '' })) } : { items: [] },
    fields: [{ n: 'h1', l: 'Order details', t: 'head' }, { n: 'customer', l: 'Customer', t: 'select', req: true, opts: optCustomers }, { n: 'custPo', l: 'Customer PO no.', t: 'text' }, { n: 'att', l: 'SO copy (customer order file)', t: 'files', accept: '.pdf,.jpg,.jpeg,.png,.webp', maxBytes: 2 * 1024 * 1024, hint: 'Upload the customer-provided order copy. PDF or image, up to 2 MB; saved in this browser.' }, { n: 'payTerms', l: 'Payment terms', t: 'select', opts: () => optM('paymentTerms') }, { n: 'remarks', l: 'Remarks', t: 'text' },
      { n: 'h2', l: 'Items', t: 'head' },
      { n: 'items', l: '', t: 'lines', addLabel: 'Add item', blank: () => ({ cat: '', item: '', qty: '', rate: '', taxPct: 18, exp: '' }), foot: rows => '<b>Total: ' + inr(rows.reduce((a, r) => a + amt(r), 0)) + '</b> <span class="muted small">(including tax)</span>',
        cols: [{ n: 'cat', l: 'Category', t: 'select', w: '14%', opts: () => ITEM_TYPES, onChange: r => { r.item = ''; } }, { n: 'item', l: 'Item name', t: 'select', w: '22%', opts: (v, r) => optItems(i => !r.cat || i.type === r.cat), onChange: r => { const it = byId('items', r.item); if (it) { r.cat = it.type; r.rate = it.price || it.cost; r.taxPct = it.taxPct != null ? it.taxPct : 18; } } }, { n: 'stock', l: 'In stock', t: 'calc', calc: r => r.item ? qty(onHand(r.item)) + ' ' + esc(unitOf(r.item)) : '' }, { n: 'qty', l: 'Qty', t: 'number', w: '9%' }, { n: 'rate', l: 'Rate ₹', t: 'number', w: '10%' }, { n: 'taxPct', l: 'Tax %', t: 'number', w: '7%' }, { n: 'exp', l: 'Delivery date', t: 'date', w: '14%' }, { n: 'amt', l: 'Amount', t: 'calc', calc: r => inr(amt(r)) }] }],
    onSubmit: v => { run(() => saveSO(v, id), id ? 'Sales order updated' : 'Sales order saved'); }
  });
}
ACT.soNew = () => soForm(); ACT.soEdit = id => { closeAllOv(); soForm(id); };
ACT.soCancel = id => { closeAllOv(); cancelQtyForm({ kind: 'so', id }); };
function soTimeline(s) {
  const ev = [{ d: s.date, o: 0, t: 'Sales order received', by: s.createdBy, c: 'info' }];
  DB.dispatches.filter(r => r.so === s.id).forEach(r => ev.push({ d: r.date, o: 1, t: (r.status === 'Posted' ? 'Dispatched ' : 'Dispatch cancelled · ') + qty(sumQty(r.lines)) + ' · ' + r.no + (r.vehicle ? ' · ' + r.vehicle : ''), by: r.createdBy, c: r.status === 'Posted' ? 'good' : 'bad' }));
  DB.sreturns.filter(r => r.so === s.id).forEach(r => ev.push({ d: r.date, o: 2, t: 'Customer returned ' + qty(sumQty(r.lines)) + ' · ' + r.no + ' · ' + r.reason, by: r.createdBy, c: 'warn' }));
  (s.cancels || []).forEach(c => ev.push({ d: c.date, o: 3, t: 'Cancelled ' + qty(c.lines.reduce((a, l) => a + l.qty, 0)) + ' qty · ' + c.reason, by: c.by, c: 'bad' }));
  if (s.status === 'Completed') ev.push({ d: today(), o: 4, t: 'Order completed. Everything dispatched.', by: '', c: 'good' });
  return ev.sort((a, b) => (a.d + a.o).localeCompare(b.d + b.o));
}
ACT.soView = id => {
  const s = byId('sos', id), t = soStats(s), ds = DB.dispatches.filter(d => d.so === id), rs = DB.sreturns.filter(r => r.so === id), c = byId('customers', s.customer) || {};
  const foot = (soOpen(s) && can('dispatch', 'create') ? btn('soDispatch', id, 'Dispatch', 'pri') : '') + (s.items.some(l => l.dispatched > l.returned) && can('sreturn', 'create') ? btn('soReturn', id, 'Customer return') : '') + (soOpen(s) && can('so', 'delete') ? btn('soCancel', id, 'Cancel order', 'danger') : '') + (soOpen(s) && can('so', 'edit') ? btn('soEdit', id, 'Edit') : '');
  const pane = (k, on, h) => '<div class="vpane" data-pane="' + k + '"' + (on ? '' : ' hidden') + '>' + h + '</div>', tab = (k, l, on, n) => '<button class="' + (on ? 'on' : '') + '" data-act="vtab" data-a="' + k + '">' + l + (n != null ? '<span class="n" style="background:var(--neu)">' + n + '</span>' : '') + '</button>';
  const det = '<div class="grid g4" style="margin-bottom:14px">' + kpi('Ordered qty', qty(t.ordered), inr(t.value) + ' order value', 'k-pri') + kpi('Dispatched', qty(t.dispatched), inr(t.dispValue) + ' dispatched', 'k-good') + kpi('Pending', qty(t.pending), inr(t.pendValue) + ' to dispatch', 'k-warn') + kpi('Returned / cancelled', qty(t.returned) + ' / ' + qty(t.cancelled), inr(t.retValue) + ' returned', 'k-bad') + '</div>' +
    kv([['Customer', nm('customers', s.customer)], ['Customer GSTIN', c.gst], ['Order date', fmtDate(s.date)], ['Customer PO', s.custPo], ['SO copy', soFilesHTML(s.att), 1], ['Payment terms', ptName(s.payTerms)], ['Created by', s.createdBy], ['Remarks', s.remarks]]) + (s.cancelReason ? '<p class="small" style="color:var(--bad)"><b>Last cancel reason:</b> ' + esc(s.cancelReason) + '</p>' : '');
  const itm = linesTable(['Item', 'Unit', 'Delivery', 'Ordered', 'Dispatched', 'Cancelled', 'Pending', 'Returned', 'Rate', 'Amount'], s.items.map(l => [esc(itemLbl(l.item)), esc(unitOf(l.item)), fmtDate(l.exp) + lateBadge(l.exp, pendQ(l, l.dispatched) > 0 && soOpen(s)), qty(l.qty), '<b class="pos">' + qty(l.dispatched) + '</b>', N(l.cancelled) ? '<span class="neg">' + qty(l.cancelled) + '</span>' : '0', '<b>' + qty(pendQ(l, l.dispatched)) + '</b>', l.returned ? '<span class="neg">' + qty(l.returned) + '</span>' : '0', inr(l.rate), inr(l.qty * N(l.rate) * (1 + N(l.taxPct) / 100))]), [3, 4, 5, 6, 7, 8, 9], ['Total', '', '', qty(t.ordered), qty(t.dispatched), qty(t.cancelled), qty(t.pending), qty(t.returned), '', inr(t.value)]);
  const dp = ds.length ? linesTable(['Dispatch', 'Date', 'Vehicle', 'Qty', 'Transport', 'Status'], ds.map(d => ['<a href="#" data-act="dspView" data-a="' + d.id + '" class="mono">' + esc(d.no) + '</a>', fmtDate(d.date), esc(d.vehicle), qty(sumQty(d.lines)), d.transport && d.transport.yes ? inr(d.transport.amount) : '—', badge(d.status)]), [3, 4]) : '<div class="empty">Nothing dispatched yet.</div>';
  const rt = rs.length ? linesTable(['Return', 'Date', 'Reason', 'Qty', 'Status'], rs.map(r => ['<span class="mono">' + esc(r.no) + '</span>', fmtDate(r.date), esc(r.reason), qty(sumQty(r.lines)), badge(r.status)]), [3]) : '<div class="empty">No returns.</div>';
  const tl = '<div class="tl">' + soTimeline(s).map(e => '<div class="ev ' + e.c + '"><b>' + esc(e.t) + '</b><small>' + fmtDate(e.d) + (e.by ? ' · ' + esc(e.by) : '') + '</small></div>').join('') + '</div>';
  closeAllOv(); openView('Sales order ' + esc(s.no) + ' ' + badge(s.status), '<div class="vt"><div class="tabs" role="tablist" style="margin-top:0">' + tab('det', 'Details', true) + tab('itm', 'Items', false, s.items.length) + tab('dp', 'Dispatch', false, ds.length) + tab('rt', 'Returns', false, rs.length) + tab('tl', 'Timeline', false) + '</div>' + pane('det', true, det) + pane('itm', false, itm) + pane('dp', false, dp) + pane('rt', false, rt) + pane('tl', false, tl) + '</div>', foot, 1040);
};

/* ---------- dispatch ---------- */
function dspForm(soId) {
  need('dispatch', 'create'); const s = byId('sos', soId); if (!s || !soOpen(s)) throw new Error('This order is not open for dispatch');
  openForm({
    title: 'Dispatch · ' + s.no, wide: true, note: 'Customer: <b>' + esc(nm('customers', s.customer)) + '</b>. Enter the quantity going out now. Stock reduces immediately.',
    values: { so: s.id, date: today(), tr: 'No', wh: defWh(s.items[0].item) || (optWh()[0] || {}).v, lines: soLinesFor(s) },
    fields: [{ n: 'date', l: 'Dispatch date', t: 'date', req: true }, { n: 'vehicle', l: 'Vehicle no.', t: 'text', req: true }, { n: 'transporter', l: 'Transporter', t: 'text' }, { n: 'challan', l: 'Challan / invoice no.', t: 'text' }, { n: 'wh', l: 'Dispatch from warehouse', t: 'select', req: true, noblank: true, opts: optWh }].concat(transportFields(), [{ n: 'remarks', l: 'Remarks', t: 'text' }, { n: 'att', l: 'Attachments (challan, invoice, photos) optional', t: 'files' },
      { n: 'lines', l: 'Items', t: 'lines', fixed: true, foot: lineFoot, cols: [{ n: 'itemL', l: 'Item', t: 'text-ro' }, { n: 'unit', l: 'Unit', t: 'text-ro' }, { n: 'ord', l: 'Order qty', t: 'text-ro' }, { n: 'disp', l: 'Dispatched', t: 'text-ro' }, { n: 'can', l: 'Cancelled', t: 'text-ro' }, { n: 'pend', l: 'Pending', t: 'text-ro' }, { n: 'stock', l: 'In stock', t: 'text-ro' }, { n: 'now', l: 'Dispatch now', t: 'number', w: '15%' }] }]),
    onSubmit: v => { v.so = s.id; run(() => saveDispatch(v), 'Dispatched and stock updated'); }
  });
}
ACT.soDispatch = id => { closeAllOv(); dspForm(id); };
ACT.dspView = id => {
  const d = byId('dispatches', id);
  openView('Dispatch ' + esc(d.no) + ' ' + badge(d.status), kv([['Sales order', d.soNo], ['Customer', nm('customers', d.customer)], ['Date', fmtDate(d.date)], ['Vehicle', d.vehicle], ['Transporter', d.transporter], ['Challan / invoice', d.challan], ['Warehouse', nm('warehouses', d.wh)]].concat(transportKV(d.transport), [['Attachments', attChips(d.att), 1], ['Dispatched by', d.createdBy], ['Remarks', d.remarks]])) + (d.cancelReason ? '<p class="small" style="color:var(--bad)"><b>Cancelled:</b> ' + esc(d.cancelReason) + '</p>' : '') + '<div class="sec">Items</div>' + linesTable(['Item', 'Unit', 'Dispatched qty', 'Rate', 'Value'], d.lines.map(l => [esc(itemLbl(l.item)), esc(unitOf(l.item)), qty(l.qty), inr(l.rate), inr(l.qty * l.rate)]), [2, 3, 4]),
    (d.status === 'Posted' && can('dispatch', 'delete') ? btn('dspCancel', id, 'Cancel dispatch', 'danger') : '') + btn('dspPDF', id, ic('printer') + ' Challan PDF'));
};
ACT.dspPDF = id => { const d = byId('dispatches', id); docPDF({ title: 'Delivery Challan', no: d.no, meta: [['Customer', nm('customers', d.customer)], ['Sales order', d.soNo], ['Date', fmtDate(d.date)], ['Vehicle', d.vehicle], ['Transporter', d.transporter], ['Invoice / challan', d.challan], ['Customer GSTIN', nm('customers', d.customer, 'gst')], ['Dispatched from', nm('warehouses', d.wh)]], head: ['Item', 'Unit', 'Qty'], body: d.lines.map(l => [itemLbl(l.item), unitOf(l.item), qty(l.qty)]), totals: [['Total quantity', qty(sumQty(d.lines))]] }); };
ACT.dspCancel = id => { closeAllOv(); const d = byId('dispatches', id); cancelForm({ mod: 'dispatch', title: 'Cancel dispatch ' + d.no, note: 'Dispatched goods come back into stock and the order pending quantity is restored.', fn: v => cancelDispatch(id, v), done: 'Dispatch cancelled' }); };

/* ---------- sales return ---------- */
function sretForm(soId) {
  need('sreturn', 'create');
  const cands = () => DB.sos.filter(s => s.items.some(l => l.dispatched - l.returned > 0)).map(s => ({ v: s.id, l: s.no + ' · ' + nm('customers', s.customer) }));
  if (!cands().length) throw new Error('Nothing has been dispatched yet, so there is nothing to return.');
  const s0 = soId ? byId('sos', soId) : null;
  openForm({
    title: 'Customer return', wide: true, note: 'Returned goods are added back to the warehouse you choose. Pick a scrap or rejection store for damaged goods.',
    values: { so: s0 ? s0.id : '', date: today(), wh: (optWh()[0] || {}).v, lines: s0 ? soLinesFor(s0) : [] },
    fields: [{ n: 'so', l: 'Sales order', t: 'select', req: true, opts: cands, onChange: (v, rows) => { const s = byId('sos', v.so); rows.lines = s ? soLinesFor(s) : []; } }, { n: 'date', l: 'Return date', t: 'date', req: true }, { n: 'wh', l: 'Receive returned goods into', t: 'select', req: true, noblank: true, opts: optWh }, { n: 'reason', l: 'Reason', t: 'select', req: true, opts: () => optM('returnReasons') }, { n: 'remarks', l: 'Remarks', t: 'text', full: true },
      { n: 'lines', l: 'Items', t: 'lines', fixed: true, foot: lineFoot, cols: [{ n: 'itemL', l: 'Item', t: 'text-ro' }, { n: 'unit', l: 'Unit', t: 'text-ro' }, { n: 'disp', l: 'Dispatched', t: 'text-ro' }, { n: 'ret', l: 'Already returned', t: 'text-ro' }, { n: 'max', l: 'Can return', t: 'text-ro' }, { n: 'now', l: 'Return now', t: 'number', w: '16%' }] }],
    onSubmit: v => { run(() => saveSalesReturn(v), 'Return posted and stock updated'); }
  });
}
ACT.soReturn = id => { closeAllOv(); sretForm(id); }; ACT.sretNew = () => sretForm();
ACT.sretView = id => {
  const r = byId('sreturns', id);
  openView('Sales return ' + esc(r.no) + ' ' + badge(r.status), kv([['Sales order', r.soNo], ['Customer', nm('customers', r.customer)], ['Date', fmtDate(r.date)], ['Reason', r.reason], ['Stored in', nm('warehouses', r.wh)], ['Remarks', r.remarks]]) + '<div class="sec">Items</div>' + linesTable(['Item', 'Unit', 'Returned qty', 'Value'], r.lines.map(l => [esc(itemLbl(l.item)), esc(unitOf(l.item)), qty(l.qty), inr(l.qty * l.rate)]), [2, 3]), r.status === 'Posted' && can('sreturn', 'delete') ? btn('sretCancel', id, 'Cancel return', 'danger') : '');
};
ACT.sretCancel = id => { closeAllOv(); const r = byId('sreturns', id); cancelForm({ mod: 'sreturn', title: 'Cancel return ' + r.no, note: 'The returned goods are removed from stock again.', fn: v => cancelSalesReturn(id, v), done: 'Return cancelled' }); };

/* ---------- pages ---------- */
const soCols = tab => [
  { label: 'Action', act: true, nosort: true, fmt: r => abtn('soView', r.id, 'View', 'pri') },
  { label: 'Order no.', sort: r => r.s.no, fmt: r => '<a href="#" data-act="soView" data-a="' + r.id + '" class="mono">' + esc(r.s.no) + '</a>', txt: r => r.s.no }, { label: 'Date', sort: r => r.s.date, fmt: r => fmtDate(r.s.date), txt: r => r.s.date },
  { label: 'Customer', sort: r => nm('customers', r.s.customer), fmt: r => esc(nm('customers', r.s.customer)), txt: r => nm('customers', r.s.customer) }, { label: 'SO copy', nosort: true, fmt: r => (r.s.att || []).length ? '<span class="badge b-good">Attached</span>' : '<span class="muted small">Not attached</span>', txt: r => (r.s.att || []).length ? 'Attached' : 'Not attached' }, { label: 'Items', nosort: true, fmt: r => '<span class="small">' + esc(itemsText(r.s.items)) + '</span>', txt: r => itemsText(r.s.items, 9) },
  { label: 'Order qty', r: true, sort: r => r.t.ordered, fmt: r => qty(r.t.ordered), txt: r => r.t.ordered }, { label: 'Dispatched', r: true, sort: r => r.t.dispatched, fmt: r => '<span class="pos">' + qty(r.t.dispatched) + '</span>', txt: r => r.t.dispatched },
  { label: 'Pending', r: true, sort: r => r.t.pending, fmt: r => r.t.pending ? '<b>' + qty(r.t.pending) + '</b>' : '0', txt: r => r.t.pending }, { label: 'Cancelled', r: true, sort: r => r.t.cancelled, fmt: r => r.t.cancelled ? '<span class="neg">' + qty(r.t.cancelled) + '</span>' : '0', txt: r => r.t.cancelled }, { label: 'Returned', r: true, sort: r => r.t.returned, fmt: r => r.t.returned ? '<span class="neg">' + qty(r.t.returned) + '</span>' : '0', txt: r => r.t.returned },
  { label: 'Value', r: true, sort: r => r.t.value, fmt: r => inr(r.t.value), txt: r => r.t.value }, { label: 'Next delivery', sort: r => r.s.expected || '', fmt: r => fmtDate(r.s.expected) + lateBadge(r.s.expected, soOpen(r.s)), txt: r => r.s.expected }, { label: 'Status', sort: r => r.s.status, fmt: r => badge(r.s.status), txt: r => r.s.status }];
const soFilters = [{ k: 'c', label: 'Customer', opts: () => optCustomers(), get: r => r.s.customer }];
PAGES['/sales/orders'] = () => {
  const tab = tabCur('so', 'pend'), pend = soRows().filter(r => soOpen(r.s));
  return pageHead('Sales Orders', 'Enter orders received from customers. Dispatch and returns are made against these orders.', can('so', 'create') ? btn('soNew', null, ic('plus') + ' New sales order', 'pri') : '', 'Sales') + pendTabs('so', pend.length) +
    tableHTML('so' + tab, { cols: soCols(tab), rows: () => soRows().filter(r => tab === 'pend' ? soOpen(r.s) : !soOpen(r.s)), search: r => r.s.no + nm('customers', r.s.customer) + r.s.custPo + itemsText(r.s.items, 20), filters: soFilters, export: 'Sales Orders ' + (tab === 'pend' ? 'Pending' : 'History'), mod: 'so', imp: 'so', rowCls: r => cancelledCls(r.s), emptyTitle: tab === 'pend' ? 'No pending sales orders' : 'No history yet', empty: tab === 'pend' ? 'Add the first order received from a customer.' : 'Completed and cancelled orders appear here.' });
};
PAGES['/sales/dispatch'] = () => {
  const tab = tabCur('dsp', 'pend'), pend = soRows().filter(r => soOpen(r.s));
  const hist = [{ label: 'Action', act: true, nosort: true, fmt: r => abtn('dspView', r.id, 'View') + (r.status === 'Posted' && can('dispatch', 'delete') ? ' ' + abtn('dspCancel', r.id, 'Cancel', 'danger') : '') }, { label: 'Dispatch', k: 'no', fmt: r => '<a href="#" data-act="dspView" data-a="' + r.id + '" class="mono">' + esc(r.no) + '</a>' }, { label: 'Date', k: 'date', fmt: r => fmtDate(r.date) }, { label: 'Order no.', k: 'soNo', fmt: r => '<span class="mono">' + esc(r.soNo) + '</span>' }, { label: 'Customer', sort: r => nm('customers', r.customer), fmt: r => esc(nm('customers', r.customer)) },
    { label: 'Items', nosort: true, fmt: r => '<span class="small">' + esc(itemsText(r.lines)) + '</span>', txt: r => itemsText(r.lines, 9) }, { label: 'Dispatched qty', r: true, sort: r => sumQty(r.lines), fmt: r => '<b>' + qty(sumQty(r.lines)) + '</b>', txt: r => sumQty(r.lines) }, { label: 'Vehicle', k: 'vehicle' }, { label: 'Status', k: 'status', fmt: r => badge(r.status) }];
  return pageHead('Dispatch', 'Dispatch goods against sales orders received. Pending orders wait here until dispatched.', '', 'Sales') + pendTabs('dsp', pend.length) +
    (tab === 'pend' ? tableHTML('dspp', { cols: soCols('pend').map((c, i) => i === 0 ? { label: 'Action', act: true, nosort: true, fmt: r => (can('dispatch', 'create') ? abtn('soDispatch', r.id, 'Dispatch', 'pri') + ' ' : '') + abtn('soView', r.id, 'View') } : c), rows: () => soRows().filter(r => soOpen(r.s)), search: r => r.s.no + nm('customers', r.s.customer) + itemsText(r.s.items, 20), filters: soFilters, export: 'Pending Dispatch', mod: 'dispatch', emptyTitle: 'Nothing waiting to be dispatched', empty: 'All sales orders are fully dispatched.' })
      : tableHTML('dsph', { cols: hist, rows: () => DB.dispatches, search: r => r.no + r.soNo + r.vehicle + nm('customers', r.customer), filters: [{ k: 'c', label: 'Customer', opts: () => optCustomers(), get: r => r.customer }, { k: 's', label: 'Status', opts: () => ['Posted', 'Cancelled'], get: r => r.status }], export: 'Dispatch History', mod: 'dispatch', rowCls: cancelledCls, emptyTitle: 'No dispatches yet', empty: 'Dispatch goods from the Pending tab.' }));
};
PAGES['/sales/returns'] = () => pageHead('Sales Returns', 'Goods returned by customers against dispatched orders.', can('sreturn', 'create') ? btn('sretNew', null, ic('plus') + ' New return', 'pri') : '', 'Sales') +
  tableHTML('srn', { cols: [{ label: 'Action', act: true, nosort: true, fmt: r => abtn('sretView', r.id, 'View') + (r.status === 'Posted' && can('sreturn', 'delete') ? ' ' + abtn('sretCancel', r.id, 'Cancel', 'danger') : '') }, { label: 'Return', k: 'no', fmt: r => '<a href="#" data-act="sretView" data-a="' + r.id + '" class="mono">' + esc(r.no) + '</a>' }, { label: 'Date', k: 'date', fmt: r => fmtDate(r.date) }, { label: 'Order no.', k: 'soNo', fmt: r => '<span class="mono">' + esc(r.soNo) + '</span>' }, { label: 'Customer', sort: r => nm('customers', r.customer), fmt: r => esc(nm('customers', r.customer)) }, { label: 'Items', nosort: true, fmt: r => '<span class="small">' + esc(itemsText(r.lines)) + '</span>', txt: r => itemsText(r.lines, 9) }, { label: 'Returned qty', r: true, sort: r => sumQty(r.lines), fmt: r => '<b class="neg">' + qty(sumQty(r.lines)) + '</b>', txt: r => sumQty(r.lines) }, { label: 'Stored in', sort: r => nm('warehouses', r.wh), fmt: r => esc(nm('warehouses', r.wh)) }, { label: 'Reason', k: 'reason' }, { label: 'Status', k: 'status', fmt: r => badge(r.status) }], rows: () => DB.sreturns, search: r => r.no + r.soNo + r.reason + nm('customers', r.customer), export: 'Sales Returns', mod: 'sreturn', rowCls: cancelledCls, emptyTitle: 'No returns yet', empty: 'Customer returns you post will be listed here.' });

/* ---------- sales dashboard (the sales report) ---------- */
const SD = { customer: '' };
document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.sd) { SD[e.target.dataset.sd] = e.target.value; render(); } });
PAGES['/sales'] = () => {
  const B = mkBuckets(DF.from, DF.to), sos = DB.sos.filter(s => inDF(s.date) && s.status !== 'Cancelled' && (!SD.customer || s.customer === SD.customer)), all = sos.map(s => ({ s, t: soStats(s) })), sum = k => r3(all.reduce((a, x) => a + x.t[k], 0));
  const cus = {}, itm = {};
  all.forEach(x => { const c = cus[x.s.customer] = cus[x.s.customer] || { id: x.s.customer, n: 0, o: 0, d: 0, pe: 0, t: 0, v: 0 }; c.n++; c.o += x.t.ordered; c.d += x.t.dispatched; c.pe += x.t.pending; c.t += x.t.returned; c.v += x.t.value; x.s.items.forEach(l => { const i = itm[l.item] = itm[l.item] || { id: l.item, o: 0, d: 0, pe: 0, t: 0, v: 0 }; i.o += l.qty; i.d += l.dispatched; i.t += l.returned; i.pe += pendQ(l, l.dispatched); i.v += l.qty * N(l.rate) * (1 + N(l.taxPct) / 100); }); });
  const flt = '<label class="small muted">Customer <select data-sd="customer"><option value="">All customers</option>' + optCustomers().map(o => '<option value="' + o.v + '"' + (SD.customer === o.v ? ' selected' : '') + '>' + esc(o.l) + '</option>').join('') + '</select></label>';
  const chart = barChart(B.map(b => b.label), [{ name: 'Order value', data: B.map(b => sos.filter(s => s.date >= b.from && s.date <= b.to).reduce((a, s) => a + soStats(s).value, 0)), color: 'var(--c2)' }, { name: 'Dispatched value', data: B.map(b => DB.dispatches.filter(r => r.status === 'Posted' && r.date >= b.from && r.date <= b.to && (!SD.customer || r.customer === SD.customer)).reduce((a, r) => a + r.lines.reduce((x, l) => x + l.qty * N(l.rate), 0), 0)), color: 'var(--c4)' }], { fmt: v => inrS(v).replace('₹', '') });
  const cancelled = DB.sos.filter(s => inDF(s.date) && s.status === 'Cancelled' && (!SD.customer || s.customer === SD.customer)).length;
  const pendList = all.filter(x => soOpen(x.s)).sort((a, b) => (a.s.expected || '9').localeCompare(b.s.expected || '9')).slice(0, 8);
  return pageHead('Sales Dashboard', 'Sales report: orders received, dispatched, pending and returned.', can('so', 'create') ? btn('soNew', null, ic('plus') + ' New sales order', 'pri') : '', 'Sales') + dfBar(flt) +
    '<div class="grid g4">' + kpi('Orders received', all.length, inr(sum('value')) + ' order value', 'k-pri', '/sales/orders') + kpi('Dispatched qty', qty(sum('dispatched')), inr(sum('dispValue')) + ' dispatched value', 'k-good', '/sales/dispatch') + kpi('Pending dispatch', qty(sum('pending')), inr(sum('pendValue')) + ' pending value', 'k-warn', '/sales/dispatch') + kpi('Returned qty', qty(sum('returned')), inr(sum('retValue')) + ' returned value', 'k-bad', '/sales/returns') + '</div>' +
    '<div class="grid g4" style="margin-top:14px">' + kpi('Open orders', all.filter(x => soOpen(x.s)).length, 'waiting for dispatch', 'k-warn', '/sales/orders') + kpi('Completed orders', all.filter(x => x.s.status === 'Completed').length, 'fully dispatched', 'k-good') + kpi('Short closed', all.filter(x => x.s.status === 'Short Closed').length, 'balance cancelled', 'k-bad') + kpi('Cancelled orders', cancelled, 'not counted above', 'k-bad') + '</div>' +
    '<div class="grid gt" style="margin-top:14px"><div class="card"><div class="ch"><h3>Order value vs dispatched value</h3></div><div class="cb">' + chart + '</div></div><div class="card"><div class="ch"><h3>Top customers by value</h3></div><div class="cb">' + hbars(Object.values(cus).sort((a, b) => b.v - a.v).slice(0, 6).map(v => ({ l: nm('customers', v.id), v: v.v, cls: 'w' })), inrS) + '</div></div></div>' +
    '<div class="sec">Customer-wise report</div>' + tableHTML('sdc', { cols: [{ label: 'Customer', sort: r => nm('customers', r.id), fmt: r => '<b>' + esc(nm('customers', r.id)) + '</b>', txt: r => nm('customers', r.id) }, { label: 'Orders', r: true, k: 'n' }, { label: 'Order qty', r: true, sort: r => r.o, fmt: r => qty(r.o), txt: r => r.o }, { label: 'Dispatched', r: true, sort: r => r.d, fmt: r => '<span class="pos">' + qty(r.d) + '</span>', txt: r => r.d }, { label: 'Pending', r: true, sort: r => r.pe, fmt: r => qty(r.pe), txt: r => r.pe }, { label: 'Returned', r: true, sort: r => r.t, fmt: r => qty(r.t), txt: r => r.t }, { label: 'Value ₹', r: true, sort: r => r.v, fmt: r => inr(r.v), txt: r => r2(r.v) }], rows: () => Object.values(cus), export: 'Sales Customer-wise Report', mod: 'sdash', pageSize: 8, emptyTitle: 'No sales orders in this period' }) +
    '<div class="sec">Item-wise report</div>' + tableHTML('sdi', { cols: [{ label: 'Item', sort: r => itemLbl(r.id), fmt: r => esc(itemLbl(r.id)), txt: r => itemLbl(r.id) }, { label: 'Unit', fmt: r => esc(unitOf(r.id)), txt: r => unitOf(r.id) }, { label: 'Order qty', r: true, sort: r => r.o, fmt: r => qty(r.o), txt: r => r.o }, { label: 'Dispatched', r: true, sort: r => r.d, fmt: r => '<span class="pos">' + qty(r.d) + '</span>', txt: r => r.d }, { label: 'Pending', r: true, sort: r => r.pe, fmt: r => qty(r.pe), txt: r => r.pe }, { label: 'Returned', r: true, sort: r => r.t, fmt: r => qty(r.t), txt: r => r.t }, { label: 'Value ₹', r: true, sort: r => r.v, fmt: r => inr(r.v), txt: r => r2(r.v) }], rows: () => Object.values(itm), export: 'Sales Item-wise Report', mod: 'sdash', pageSize: 8, emptyTitle: 'No sales orders in this period' }) +
    '<div class="sec">Pending sales orders</div><div class="card"><div class="tw"><table class="t"><thead><tr><th>Action</th><th>Order no.</th><th>Customer</th><th class="r">Order qty</th><th class="r">Dispatched</th><th class="r">Pending</th><th>Delivery</th></tr></thead><tbody>' + (pendList.length ? pendList.map(x => '<tr><td class="act">' + (can('dispatch', 'create') ? abtn('soDispatch', x.s.id, 'Dispatch', 'pri') : '') + '</td><td><a href="#" data-act="soView" data-a="' + x.s.id + '" class="mono">' + esc(x.s.no) + '</a></td><td>' + esc(nm('customers', x.s.customer)) + '</td><td class="r">' + qty(x.t.ordered) + '</td><td class="r">' + qty(x.t.dispatched) + '</td><td class="r"><b>' + qty(x.t.pending) + '</b></td><td>' + fmtDate(x.s.expected) + lateBadge(x.s.expected, true) + '</td></tr>').join('') : '<tr><td colspan="7" class="empty">No pending sales orders</td></tr>') + '</tbody></table></div></div>';
};

/* --- pages_prod_inv.js --- */
/* ===================== Production (daily entry) and Inventory ===================== */
const fgItems = () => optItems(i => i.type === 'Finished Good');
const consumeCols = (wide) => [{ n: 'item', l: 'Material', t: 'select', w: '38%', opts: () => optItems(i => i.type !== 'Finished Good'), onChange: r => { r.wh = r.wh || defWh(r.item); } }, { n: 'avail', l: 'In stock', t: 'calc', calc: r => r.item ? qty(bal(r.item, r.wh)) + ' ' + esc(unitOf(r.item)) : '' }, { n: 'qty', l: 'Used qty', t: 'number', w: '16%' }, { n: 'wh', l: 'Taken from', t: 'select', opts: () => optWh() }];
/* shared form body for "produce + consume": used by Daily Production Entry and by manual production in Inventory */
function prodFields(isManual) {
  const auto = (v, rows) => { if (v.auto) rows.consume = bomFor(v.item, N(isManual ? v.qty : v.produced)).map(c => Object.assign({}, c)); };
  return { auto, consume: { n: 'consume', l: 'Materials used (from the product BOM, edit if different)', t: 'lines', addLabel: 'Add material', blank: () => ({ item: '', qty: '', wh: '' }), cols: consumeCols() } };
}
function dpeForm() {
  need('production', 'create'); const pf = prodFields(false), me = ctx.user;
  openForm({
    title: 'Daily production entry', wide: true, note: 'Record what was produced. Finished goods are added to stock and the materials used are deducted.',
    values: { date: today(), shift: (optM('shifts')[0] || {}).v, dept: mid('departments', 'Production'), operator: me.name, auto: true, consume: [] },
    fields: [{ n: 'date', l: 'Production date', t: 'date', req: true }, { n: 'shift', l: 'Shift', t: 'select', req: true, opts: () => optM('shifts') }, { n: 'dept', l: 'Department', t: 'select', opts: () => optM('departments') },
      { n: 'item', l: 'Product', t: 'select', req: true, opts: fgItems, onChange: (v, rows) => { v.wh = defWh(v.item); pf.auto(v, rows); } }, { n: 'planned', l: 'Planned quantity', t: 'number', min: 0 }, { n: 'produced', l: 'Total produced', t: 'number', req: true, min: 0, onChange: (v, rows) => pf.auto(v, rows) }, { n: 'rejected', l: 'Rejected quantity', t: 'number', min: 0 }, { n: 'wh', l: 'Store finished goods in', t: 'select', req: true, opts: optWh },
      { n: 'operator', l: 'Operator', t: 'text' }, { n: 'remarks', l: 'Remarks', t: 'text' }, { n: 'chk', l: 'Result', t: 'out' }, { n: 'auto', l: '', t: 'checkbox', cb: 'Calculate material from BOM automatically', onChange: (v, rows) => pf.auto(v, rows) }, pf.consume],
    calc: v => { const p = N(v.produced), r = N(v.rejected), g = p - r; return { chk: p ? (r > p ? '<span class="badge b-bad">Rejected is more than produced</span>' : '<span class="badge b-good">Good quantity: ' + qty(g) + '</span> ' + (N(v.planned) ? pct(p, N(v.planned)) + '% of plan · ' : '') + pct(r, p) + '% rejection') : '<span class="muted">Enter the produced quantity</span>' }; },
    onSubmit: v => { run(() => saveDailyEntry(v), 'Production entry saved and stock updated'); }
  });
}
ACT.dpeNew = () => dpeForm();
ACT.dpeView = id => {
  const e = byId('dentries', id);
  openView('Production ' + esc(e.no) + ' ' + badge(e.status), kv([['Date', fmtDate(e.date)], ['Shift', nm('shifts', e.shift)], ['Department', nm('departments', e.dept)], ['Product', itemLbl(e.item)], ['Planned', qty(e.planned)], ['Produced', qty(e.produced)], ['Rejected', qty(e.rejected)], ['Good quantity', qty(e.good)], ['Efficiency', e.planned ? pct(e.produced, e.planned) + '%' : '—'], ['Stored in', nm('warehouses', e.wh)], ['Operator', e.operator], ['Entered by', e.createdBy], ['Material cost', inr(e.cost)], ['Remarks', e.remarks]]) + (e.cancelReason ? '<p class="small" style="color:var(--bad)"><b>Cancelled:</b> ' + esc(e.cancelReason) + '</p>' : '') + '<div class="sec">Materials used</div>' + (e.consume.length ? linesTable(['Material', 'Unit', 'Quantity', 'Taken from'], e.consume.map(c => [esc(itemLbl(c.item)), esc(unitOf(c.item)), qty(c.qty), esc(nm('warehouses', c.wh))]), [2]) : '<p class="muted">No material was deducted for this entry.</p>'),
    e.status === 'Posted' && can('production', 'delete') ? btn('dpeCancel', id, 'Cancel entry', 'danger') : '');
};
ACT.dpeCancel = id => { closeAllOv(); const e = byId('dentries', id); cancelForm({ mod: 'production', title: 'Cancel production entry ' + e.no, note: 'Finished goods are removed from stock and the materials used come back.', fn: v => cancelDailyEntry(id, v), done: 'Entry cancelled' }); };
PAGES['/production'] = () => {
  const t = today(), mine = ctx.user.role === 'Operator', all = DB.dentries.filter(e => !mine || e.createdBy === ctx.user.name), live = all.filter(e => e.status === 'Posted');
  const rng = live.filter(e => inDF(e.date)), td = live.filter(e => e.date === t), B = mkBuckets(DF.from, DF.to);
  const sumK = (a, k) => r3(a.reduce((s, e) => s + e[k], 0));
  const byProd = {}; rng.forEach(e => { byProd[e.item] = (byProd[e.item] || 0) + e.good; });
  const trend = barChart(B.map(b => b.label), [{ name: 'Good', data: B.map(b => sumK(rng.filter(e => e.date >= b.from && e.date <= b.to), 'good')), color: 'var(--c4)' }, { name: 'Rejected', data: B.map(b => sumK(rng.filter(e => e.date >= b.from && e.date <= b.to), 'rejected')), color: 'var(--c2)' }]);
  return pageHead('Daily Production Entry', mine ? 'Record the output of your shift. You can see your own entries.' : 'Shift-wise production. Every entry updates the stock ledger automatically.', can('production', 'create') ? btn('dpeNew', null, ic('plus') + ' New production entry', 'pri') : '', 'Production') + dfBar() +
    '<div class="grid g4">' + kpi("Today's good output", qty(sumK(td, 'good')), qty(sumK(td, 'produced')) + ' produced · ' + td.length + ' entries', 'k-good') + kpi('Produced in period', qty(sumK(rng, 'produced')), rng.length + ' entries', 'k-pri') + kpi('Rejected', qty(sumK(rng, 'rejected')), pct(sumK(rng, 'rejected'), sumK(rng, 'produced')) + '% of produced', 'k-bad') + kpi('Plan achieved', pct(sumK(rng, 'produced'), sumK(rng, 'planned')) + '%', 'actual vs planned', 'k-warn') + '</div>' +
    '<div class="grid gt" style="margin:14px 0"><div class="card"><div class="ch"><h3>Output trend</h3></div><div class="cb">' + trend + '</div></div><div class="card"><div class="ch"><h3>Good output by product</h3></div><div class="cb">' + hbars(Object.keys(byProd).map(k => ({ l: nm('items', k), v: byProd[k], cls: 'g' }))) + '</div></div></div>' +
    tableHTML('dpe', { mod: 'production', imp: 'prod', cols: [{ label: 'Action', act: true, nosort: true, fmt: r => abtn('dpeView', r.id, 'View') + (r.status === 'Posted' && can('production', 'delete') ? ' ' + abtn('dpeCancel', r.id, 'Cancel', 'danger') : '') }, { label: 'Entry', k: 'no', fmt: r => '<a href="#" data-act="dpeView" data-a="' + r.id + '" class="mono">' + esc(r.no) + '</a>', txt: r => r.no }, { label: 'Date', k: 'date', fmt: r => fmtDate(r.date), txt: r => r.date }, { label: 'Shift', sort: r => nm('shifts', r.shift), fmt: r => esc(nm('shifts', r.shift)), txt: r => nm('shifts', r.shift) }, { label: 'Product', sort: r => itemLbl(r.item), fmt: r => esc(itemLbl(r.item)), txt: r => itemLbl(r.item) },
      { label: 'Planned', r: true, k: 'planned', fmt: r => qty(r.planned) }, { label: 'Produced', r: true, k: 'produced', fmt: r => qty(r.produced) }, { label: 'Rejected', r: true, k: 'rejected', fmt: r => r.rejected ? '<span class="neg">' + qty(r.rejected) + '</span>' : '0', txt: r => r.rejected }, { label: 'Good', r: true, k: 'good', fmt: r => '<b class="pos">' + qty(r.good) + '</b>', txt: r => r.good }, { label: 'Efficiency', r: true, sort: r => r.planned ? r.produced / r.planned : 0, fmt: r => r.planned ? pct(r.produced, r.planned) + '%' : '—', txt: r => r.planned ? pct(r.produced, r.planned) + '%' : '' }, { label: 'Operator', k: 'operator' }, { label: 'Status', k: 'status', fmt: r => badge(r.status) }],
      rows: () => all.filter(e => inDF(e.date)), search: r => r.no + r.operator + itemLbl(r.item), filters: [{ k: 's', label: 'Shift', opts: () => optM('shifts'), get: r => r.shift }, { k: 'p', label: 'Product', opts: fgItems, get: r => r.item }, { k: 'st', label: 'Status', opts: () => ['Posted', 'Cancelled'], get: r => r.status }], export: 'Daily Production', mod: 'production', rowCls: cancelledCls, sort: 2, dir: -1, emptyTitle: 'No production entries in this period', empty: 'Add today\'s production with New production entry.' });
};

/* ---------- inventory: stock dashboard ---------- */
PAGES['/inventory'] = () => {
  const items = DB.items.filter(i => i.active !== false), low = lowItems(), out = items.filter(i => onHand(i.id) <= 0);
  const metrics = Object.fromEntries(items.map(i => [i.id, invMetrics(i.id)])), im = r => metrics[r.id];
  return pageHead('Inventory Dashboard', 'Stock movement, replenishment planning and closing value by item. ADC uses the last 30 days; transit is shown as 0 because transit quantities are not tracked separately yet.', (can('invtxn', 'create') ? btn('go', '/inventory/transactions', 'Manual transaction', 'pri') : '') + btn('go', '/inventory/ledger', 'Stock ledger'), 'Inventory') +
    '<div class="grid g4">' + kpi('Items', items.length, 'active in master', 'k-pri') + kpi('Stock value', inr(stockValue()), 'at average cost', 'k-good') + kpi('Re-order items', low.length, 'at or below reorder level', low.length ? 'k-warn' : 'k-good') + kpi('Out of stock', out.length, 'zero or negative', out.length ? 'k-bad' : 'k-good') + '</div>' +
    tableHTML('stk', { cols: [
      { label: 'Image', nosort: true, fmt: r => r.photo ? '<img src="' + esc(r.photo) + '" alt="' + esc(r.name) + '" style="width:42px;height:42px;object-fit:cover;border-radius:8px">' : '<span class="chip muted">—</span>', txt: r => r.photo ? 'Image' : '' },
      { label: 'Item Name', sort: r => r.name, fmt: r => '<b>' + esc(r.name) + '</b><br><span class="mono small muted">' + esc(r.code) + '</span>', txt: r => r.name + ' ' + r.code },
      { label: 'Unit', fmt: r => esc(nm('units', r.unit)), txt: r => nm('units', r.unit) },
      { label: 'Opening Qty', r: true, sort: r => im(r).opening, fmt: r => qty(im(r).opening), txt: r => im(r).opening },
      { label: 'ADC', r: true, sort: r => im(r).adc, fmt: r => '<span title="Average daily consumption over the last 30 days">' + qty(im(r).adc) + '</span>', txt: r => im(r).adc },
      { label: 'Lead Time', r: true, sort: r => r.leadTime, fmt: r => (N(r.leadTime) ? qty(r.leadTime) : '—') + (N(r.leadTime) ? ' days' : ''), txt: r => r.leadTime || 0 },
      { label: 'Safety Stock', r: true, sort: r => r.safetyStock, fmt: r => qty(r.safetyStock), txt: r => r.safetyStock || 0 },
      { label: 'Reorder Lvl', r: true, sort: r => r.min, fmt: r => qty(r.min), txt: r => r.min },
      { label: 'MOQ', r: true, sort: r => r.moq, fmt: r => qty(r.moq), txt: r => r.moq || 0 },
      { label: 'Max Level', r: true, sort: r => r.maxLevel, fmt: r => N(r.maxLevel) ? qty(r.maxLevel) : '—', txt: r => N(r.maxLevel) || 0 },
      { label: 'PO Pending', r: true, sort: r => im(r).pending, fmt: r => qty(im(r).pending), txt: r => im(r).pending },
      { label: 'In Transit', r: true, sort: r => im(r).inTransit, fmt: r => '<span title="Transit is not tracked separately in the current receiving workflow">—</span>', txt: r => 0 },
      { label: 'Received', r: true, sort: r => im(r).received, fmt: r => qty(im(r).received), txt: r => im(r).received },
      { label: 'Purchase Return', r: true, sort: r => im(r).returned, fmt: r => qty(im(r).returned), txt: r => im(r).returned },
      { label: 'Production Consumption', r: true, sort: r => im(r).prodUse, fmt: r => qty(im(r).prodUse), txt: r => im(r).prodUse },
      { label: 'Manual In', r: true, sort: r => im(r).manualIn, fmt: r => qty(im(r).manualIn), txt: r => im(r).manualIn },
      { label: 'Manual Out', r: true, sort: r => im(r).manualOut, fmt: r => qty(im(r).manualOut), txt: r => im(r).manualOut },
      { label: 'Adjustment', r: true, sort: r => im(r).adjustment, fmt: r => qty(im(r).adjustment), txt: r => im(r).adjustment },
      { label: 'Rate', r: true, sort: r => im(r).rate, fmt: r => inr(im(r).rate), txt: r => im(r).rate },
      { label: 'Stock Value', r: true, sort: r => im(r).value, fmt: r => '<b>' + inr(im(r).value) + '</b>', txt: r => im(r).value },
      { label: 'Closing Stock', r: true, sort: r => im(r).closing, fmt: r => '<b>' + qty(im(r).closing) + '</b>', txt: r => im(r).closing },
      { label: 'Stock Band', sort: r => stockStatus(r), fmt: r => badge(stockStatus(r)), txt: r => stockStatus(r) },
      { label: 'Re-Order', sort: r => im(r).closing <= N(r.min) ? 1 : 0, fmt: r => im(r).closing <= N(r.min) ? '<span class="badge b-warn">Yes</span>' : '<span class="badge b-good">No</span>', txt: r => im(r).closing <= N(r.min) ? 'Yes' : 'No' },
    ], rows: () => items, search: r => r.code + r.name + r.type, rowCls: r => stockStatus(r) === 'Out of Stock' ? 'row-out' : stockStatus(r) === 'Low Stock' ? 'row-low' : stockStatus(r) === 'Overstock' ? 'row-over' : '', filters: [{ k: 't', label: 'Category', opts: () => ITEM_TYPES, get: r => r.type }, { k: 's', label: 'Status', opts: () => ['In Stock', 'Low Stock', 'Out of Stock', 'Overstock'], get: r => stockStatus(r) }], export: 'Inventory Dashboard', mod: 'invdash', pageSize: 12, imp: 'stock' });
};
ACT.stkLedger = id => { LF.item = id; go('/inventory/ledger'); };

/* ---------- inventory: stock ledger ---------- */
const LF = { from: addDays(today(), -60), to: today(), item: '' };
document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.lf; if (!k) return; LF[k] = e.target.value; if (LF.from > LF.to) LF.to = LF.from; render(); });
PAGES['/inventory/ledger'] = () => {
  const f = '<div class="card" style="padding:10px 14px;margin-bottom:14px"><div class="tbar" style="padding:0"><b class="small muted">FILTER</b><label class="small muted">From <input type="date" data-lf="from" value="' + LF.from + '"></label><label class="small muted">To <input type="date" data-lf="to" value="' + LF.to + '"></label><label class="small muted">Item <select data-lf="item"><option value="">All items</option>' + optItems().map(o => '<option value="' + o.v + '"' + (LF.item === o.v ? ' selected' : '') + '>' + esc(o.l) + '</option>').join('') + '</select></label></div></div>';
  const rows = () => DB.txns.filter(t => t.date >= LF.from && t.date <= LF.to && (!LF.item || t.item === LF.item)).slice().reverse();
  const r0 = rows();
  return pageHead('Stock Ledger', 'Every stock movement from purchase, sales, production, maintenance and manual entries. Entries are never deleted; mistakes are reversed.', '', 'Inventory') + f +
    '<div class="grid g3" style="margin-bottom:14px">' + kpi('Stock IN', qty(r3(r0.reduce((s, t) => s + t.qtyIn, 0))), 'units in the period', 'k-good') + kpi('Stock OUT', qty(r3(r0.reduce((s, t) => s + t.qtyOut, 0))), 'units in the period', 'k-bad') + kpi('Movements', r0.length, 'ledger entries', 'k-pri') + '</div>' +
    tableHTML('led', { cols: [{ label: 'Date', k: 'date', fmt: r => fmtDate(r.date), txt: r => r.date }, { label: 'Txn ID', k: 'id', fmt: r => '<span class="mono">' + esc(r.id) + '</span>' }, { label: 'Source', k: 'source', fmt: r => badge(r.source) }, { label: 'Type', k: 'type' }, { label: 'Item', sort: r => itemLbl(r.item), fmt: r => esc(itemLbl(r.item)), txt: r => itemLbl(r.item) }, { label: 'Warehouse', sort: r => nm('warehouses', r.wh), fmt: r => esc(nm('warehouses', r.wh)), txt: r => nm('warehouses', r.wh) },
      { label: 'IN', r: true, k: 'qtyIn', fmt: r => r.qtyIn ? '<span class="pos">+' + qty(r.qtyIn) + '</span>' : '', txt: r => r.qtyIn || '' }, { label: 'OUT', r: true, k: 'qtyOut', fmt: r => r.qtyOut ? '<span class="neg">-' + qty(r.qtyOut) + '</span>' : '', txt: r => r.qtyOut || '' }, { label: 'Balance', r: true, k: 'balance', fmt: r => '<b>' + qty(r.balance) + '</b>', txt: r => r.balance }, { label: 'Reference', k: 'refNo', fmt: r => '<span class="mono">' + esc(r.refNo) + '</span>' }, { label: 'Note', k: 'remarks', fmt: r => '<span class="small muted">' + esc(r.remarks) + '</span>', txt: r => r.remarks }, { label: 'User', k: 'user' }],
      rows, search: r => r.id + r.refNo + itemLbl(r.item) + r.remarks + r.type, filters: [{ k: 's', label: 'Source', opts: () => ['Purchase', 'Sales', 'Production', 'Manual', 'Maintenance'], get: r => r.source }, { k: 'w', label: 'Warehouse', opts: optWh, get: r => r.wh }, { k: 't', label: 'Type', opts: () => [...new Set(DB.txns.map(t => t.type))], get: r => r.type }], export: 'Stock Ledger', mod: 'ledger', pageSize: 15, emptyTitle: 'No movements in this period' });
};

/* ---------- inventory: manual transactions ---------- */
const MAN_META = { Purchase: ['Purchase (stock in)', 'Stock bought outside the PO flow. Adds stock.'], Production: ['Production', 'Finished goods made outside the daily entry. Adds product, deducts materials.'], Sales: ['Sales (stock out)', 'Goods sold outside the order flow. Deducts stock.'], Adjustment: ['Adjustment', 'Correct stock after a count, damage or opening balance.'], Transfer: ['Transfer', 'Move stock from one warehouse to another.'] };
function manForm(kind) {
  need('invtxn', 'create'); const base = { date: today() };
  const lineItem = (priceKey) => ({ n: 'item', l: 'Item', t: 'select', w: '36%', opts: () => optItems(), onChange: r => { const it = byId('items', r.item); if (it && priceKey) r.rate = it[priceKey]; } });
  let fields = [{ n: 'date', l: 'Date', t: 'date', req: true }], extra = {};
  if (kind === 'Purchase') fields.push({ n: 'vendor', l: 'Vendor', t: 'select', opts: optVendors }, { n: 'wh', l: 'Store in warehouse', t: 'select', req: true, opts: optWh }, { n: 'ref', l: 'Bill / reference no.', t: 'text' }, { n: 'remarks', l: 'Remarks', t: 'text' }, { n: 'items', l: 'Items', t: 'lines', addLabel: 'Add item', blank: () => ({ item: '', qty: '', rate: '' }), cols: [lineItem('cost'), { n: 'unit', l: 'Unit', t: 'calc', calc: r => esc(unitOf(r.item)) }, { n: 'qty', l: 'Quantity', t: 'number', w: '16%' }, { n: 'rate', l: 'Rate ₹', t: 'number', w: '16%' }] });
  if (kind === 'Sales') fields.push({ n: 'customer', l: 'Customer', t: 'select', opts: optCustomers }, { n: 'wh', l: 'Take out from warehouse', t: 'select', req: true, opts: optWh }, { n: 'ref', l: 'Bill / reference no.', t: 'text' }, { n: 'remarks', l: 'Remarks', t: 'text' }, { n: 'items', l: 'Items', t: 'lines', addLabel: 'Add item', blank: () => ({ item: '', qty: '', rate: '' }), cols: [lineItem('price'), { n: 'avail', l: 'In stock', t: 'calc', calc: r => r.item ? qty(onHand(r.item)) + ' ' + esc(unitOf(r.item)) : '' }, { n: 'qty', l: 'Quantity', t: 'number', w: '16%' }, { n: 'rate', l: 'Rate ₹', t: 'number', w: '16%' }] });
  if (kind === 'Production') { const pf = prodFields(true); base.auto = true; base.consume = []; fields.push({ n: 'item', l: 'Product', t: 'select', req: true, opts: fgItems, onChange: (v, rows) => { v.wh = defWh(v.item); pf.auto(v, rows); } }, { n: 'qty', l: 'Quantity produced', t: 'number', req: true, min: 0, onChange: (v, rows) => pf.auto(v, rows) }, { n: 'wh', l: 'Store finished goods in', t: 'select', req: true, opts: optWh }, { n: 'remarks', l: 'Remarks', t: 'text' }, { n: 'auto', l: '', t: 'checkbox', cb: 'Calculate material from BOM automatically', onChange: (v, rows) => pf.auto(v, rows) }, pf.consume); }
  if (kind === 'Adjustment') fields.push({ n: 'wh', l: 'Warehouse', t: 'select', req: true, opts: optWh }, { n: 'reason', l: 'Reason', t: 'select', req: true, opts: () => optM('stockReasons') }, { n: 'remarks', l: 'Remarks', t: 'text' }, { n: 'items', l: 'Items', t: 'lines', addLabel: 'Add item', blank: () => ({ item: '', dir: 'Increase', qty: '' }), cols: [lineItem(), { n: 'avail', l: 'In stock', t: 'calc', calc: r => r.item ? qty(onHand(r.item)) + ' ' + esc(unitOf(r.item)) : '' }, { n: 'dir', l: 'Change', t: 'select', opts: () => ['Increase', 'Decrease'] }, { n: 'qty', l: 'Quantity', t: 'number', w: '16%' }] });
  if (kind === 'Transfer') fields.push({ n: 'wh', l: 'From warehouse', t: 'select', req: true, opts: optWh }, { n: 'wh2', l: 'To warehouse', t: 'select', req: true, opts: optWh }, { n: 'remarks', l: 'Remarks', t: 'text', full: true }, { n: 'items', l: 'Items', t: 'lines', addLabel: 'Add item', blank: () => ({ item: '', qty: '' }), cols: [lineItem(), { n: 'avail', l: 'In stock (all stores)', t: 'calc', calc: r => r.item ? qty(onHand(r.item)) + ' ' + esc(unitOf(r.item)) : '' }, { n: 'qty', l: 'Quantity', t: 'number', w: '16%' }] });
  openForm({ title: 'Manual ' + MAN_META[kind][0].toLowerCase(), wide: true, note: MAN_META[kind][1] + ' The entry goes straight into the stock ledger.', values: base, fields, onSubmit: v => { run(() => saveManual(kind, v), 'Entry posted to the stock ledger'); } });
}
ACT.manNew = k => manForm(k);
const manDesc = m => m.kind === 'Transfer' ? nm('warehouses', m.wh) + ' → ' + nm('warehouses', m.wh2) : m.kind === 'Production' ? 'Product: ' + nm('items', (m.lines.find(l => l.dir === 'IN') || {}).item, 'code') : m.kind === 'Purchase' ? (m.party ? nm('vendors', m.party) : 'Direct purchase') : m.kind === 'Sales' ? (m.party ? nm('customers', m.party) : 'Direct sale') : (m.reason || '');
ACT.manView = id => {
  const m = byId('manual', id);
  openView('Manual ' + esc(m.kind.toLowerCase()) + ' ' + esc(m.no) + ' ' + badge(m.status), kv([['Date', fmtDate(m.date)], ['Type', m.kind], ['Detail', manDesc(m)], ['Warehouse', m.wh ? nm('warehouses', m.wh) : '—'], ['Reference', m.ref], ['Remarks', m.remarks], ['Entered by', m.createdBy]]) + (m.cancelReason ? '<p class="small" style="color:var(--bad)"><b>Cancelled:</b> ' + esc(m.cancelReason) + '</p>' : '') + '<div class="sec">Lines</div>' + linesTable(['Item', 'Unit', 'Direction', 'Quantity'], m.lines.map(l => [esc(itemLbl(l.item)), esc(unitOf(l.item)), l.dir === 'TRF' ? badge('Transfer') : badge(l.dir === 'IN' ? 'Increase' : 'Decrease'), qty(l.qty)]), [3]), m.status === 'Posted' && can('invtxn', 'delete') ? btn('manCancel', id, 'Reverse entry', 'danger') : '');
};
ACT.manCancel = id => { closeAllOv(); const m = byId('manual', id); cancelForm({ mod: 'invtxn', title: 'Reverse entry ' + m.no, note: 'A reversing entry is posted to the ledger. The original stays visible.', fn: v => cancelManual(id, v), done: 'Entry reversed' }); };
PAGES['/inventory/transactions'] = () => pageHead('Inventory Transactions', 'Run stock manually when needed: purchase, production, sales, adjustment or transfer. Everything lands in the stock ledger.', can('invtxn', 'create') ? MAN_KINDS.map(k => btn('manNew', k, ic('plus') + ' ' + MAN_META[k][0], k === 'Purchase' ? 'pri' : '')).join('') : '', 'Inventory') +
  tableHTML('man', { cols: [{ label: 'Action', act: true, nosort: true, fmt: r => abtn('manView', r.id, 'View') + (r.status === 'Posted' && can('invtxn', 'delete') ? ' ' + abtn('manCancel', r.id, 'Reverse', 'danger') : '') }, { label: 'Entry', k: 'no', fmt: r => '<a href="#" data-act="manView" data-a="' + r.id + '" class="mono">' + esc(r.no) + '</a>' }, { label: 'Date', k: 'date', fmt: r => fmtDate(r.date), txt: r => r.date }, { label: 'Type', k: 'kind', fmt: r => badge(r.kind) }, { label: 'Detail', sort: r => manDesc(r), fmt: r => esc(manDesc(r)), txt: r => manDesc(r) }, { label: 'Items', nosort: true, fmt: r => '<span class="small">' + esc(itemsText(r.lines)) + '</span>', txt: r => itemsText(r.lines, 9) }, { label: 'Warehouse', sort: r => r.wh ? nm('warehouses', r.wh) : '', fmt: r => r.wh ? esc(nm('warehouses', r.wh)) : '—', txt: r => r.wh ? nm('warehouses', r.wh) : '' }, { label: 'By', k: 'createdBy' }, { label: 'Status', k: 'status', fmt: r => badge(r.status) }],
    rows: () => DB.manual, search: r => r.no + manDesc(r) + r.createdBy + itemsText(r.lines, 20), filters: [{ k: 'k', label: 'Type', opts: () => MAN_KINDS, get: r => r.kind }, { k: 's', label: 'Status', opts: () => ['Posted', 'Cancelled'], get: r => r.status }], export: 'Inventory Transactions', mod: 'invtxn', rowCls: cancelledCls, emptyTitle: 'No manual transactions yet', empty: 'Purchases, sales and production already update stock automatically. Use these buttons only for manual stock.' });

/* --- pages_cash_maint.js --- */
/* ===================== Petty cash and machine maintenance ===================== */
const CE = { account: '' };
document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.ce; if (k) { CE[k] = e.target.value; render(); } });

function cashForm(kind) {
  need('cashentry', 'create'); const rec = kind === 'Received';
  openForm({
    title: rec ? 'Cash received' : 'Cash expense', note: rec ? 'Money handed to the petty cash account.' : 'The amount is deducted from the account balance at once.',
    values: { date: today(), account: (optAccounts()[0] || {}).v, mode: mid('paymentModes', 'Cash') },
    fields: [{ n: 'date', l: 'Date', t: 'date', req: true }, { n: 'account', l: 'Cash account', t: 'select', req: true, noblank: true, opts: optAccounts }, { n: 'hint', l: 'Current balance', t: 'out' }].concat(rec ? [{ n: 'party', l: 'Received from', t: 'text', req: true }] : [{ n: 'category', l: 'Expense category', t: 'select', req: true, opts: () => optM('expenseCategories') }, { n: 'party', l: 'Paid to', t: 'text', req: true }]).concat([{ n: 'amount', l: 'Amount ₹', t: 'number', req: true, min: 0 }, { n: 'mode', l: 'Payment mode', t: 'select', req: true, opts: () => optM('paymentModes') }, { n: 'ref', l: rec ? 'Reference no.' : 'Bill / voucher no.', t: 'text' }, { n: 'remarks', l: 'Remarks', t: 'text' }], rec ? [] : [{ n: 'att', l: 'Bill / receipt', t: 'files' }]),
    calc: v => ({ hint: v.account ? '<b>' + inr(cashBal(v.account)) + '</b>' + (!rec && N(v.amount) > 0 ? ' → after this expense ' + inr(cashBal(v.account) - N(v.amount)) : '') : '' }),
    onSubmit: v => { run(() => saveCashEntry(kind, v), kind === 'Received' ? 'Cash received entry saved' : 'Expense entry saved'); }
  });
}
ACT.cashNew = k => cashForm(k);
ACT.cashView = id => {
  const e = byId('cashEntries', id);
  openView((e.kind === 'Received' ? 'Cash received ' : 'Expense ') + esc(e.no) + ' ' + badge(e.status), kv([['Date', fmtDate(e.date)], ['Account', accName(e.account)], [e.kind === 'Received' ? 'Received from' : 'Paid to', e.party], ['Category', e.category ? nm('expenseCategories', e.category) : '—'], ['Amount', inr(e.amount)], ['Mode', nm('paymentModes', e.mode)], ['Reference', e.ref], ['Entered by', e.createdBy], ['Remarks', e.remarks], ['Bill', attChips(e.att), 1]]) + (e.cancelReason ? '<p class="small" style="color:var(--bad)"><b>Cancelled:</b> ' + esc(e.cancelReason) + '</p>' : '') + (e.rejectReason ? '<p class="small" style="color:var(--bad)"><b>Rejected:</b> ' + esc(e.rejectReason) + '</p>' : ''),
    (e.status === 'Posted' && can('cashentry', 'delete') ? btn('cashCancel', id, 'Cancel entry', 'danger') : ''), 700);
};
ACT.cashCancel = id => { closeAllOv(); const e = byId('cashEntries', id); cancelForm({ mod: 'cashentry', title: 'Cancel entry ' + e.no, note: 'The amount is taken out of the running balance.', fn: v => cancelCashEntry(id, v), done: 'Entry cancelled' }); };
/* ---------- cash dashboard ---------- */
PAGES['/cash'] = () => {
  const B = mkBuckets(DF.from, DF.to), live = DB.cashEntries.filter(e => e.status === 'Posted'), rng = live.filter(e => inDF(e.date)), rec = rng.filter(e => e.kind === 'Received'), exp = rng.filter(e => e.kind === 'Expense'), sumA = a => r2(a.reduce((s, e) => s + e.amount, 0));
  const cat = {}; exp.forEach(e => { const c = nm('expenseCategories', e.category); cat[c] = (cat[c] || 0) + e.amount; });
  const chart = barChart(B.map(b => b.label), [{ name: 'Received', data: B.map(b => sumA(rec.filter(e => e.date >= b.from && e.date <= b.to))), color: 'var(--c4)' }, { name: 'Expense', data: B.map(b => sumA(exp.filter(e => e.date >= b.from && e.date <= b.to))), color: 'var(--c2)' }], { fmt: v => inrS(v).replace('₹', '') });
  const accRows = DB.cashAccounts.filter(a => a.active !== false).map(a => ({ id: a.id, a, rc: sumA(rec.filter(e => e.account === a.id)), ex: sumA(exp.filter(e => e.account === a.id)), bal: cashBal(a.id) }));
  return pageHead('Cash Dashboard', 'Petty cash report: balance, money received and money spent.', can('cashentry', 'create') ? btn('cashNew', 'Received', ic('plus') + ' Cash received', 'pri') + btn('cashNew', 'Expense', ic('plus') + ' Expense') : '', 'Petty Cash') + dfBar() +
    '<div class="grid g4">' + kpi('Cash balance', inr(cashTotal()), accRows.length + ' accounts', 'k-pri', '/cash/entries') + kpi('Received', inr(sumA(rec)), rec.length + ' entries in period', 'k-good', '/cash/entries') + kpi('Expense', inr(sumA(exp)), exp.length + ' entries in period', 'k-bad', '/cash/entries') + kpi('Net movement', inr(sumA(rec) - sumA(exp)), 'received minus expense', sumA(rec) - sumA(exp) < 0 ? 'k-warn' : 'k-good', '/cash/entries') + '</div>' +
    '<div class="sec">Accounts</div><div class="grid g3">' + (accRows.map(r => '<div class="card kpi link ' + (r.bal < 0 ? 'k-bad' : 'k-pri') + '" data-act="ceAcc" data-a="' + r.id + '"><small>' + esc(r.a.name) + ' · ' + esc(r.a.holder) + '</small><b>' + inr(r.bal) + '</b><i>Received ' + inr(r.rc) + ' · Spent ' + inr(r.ex) + ' in period</i></div>').join('') || '<div class="empty card">Add a cash account in Masters.</div>') + '</div>' +
    '<div class="grid gt" style="margin-top:14px"><div class="card"><div class="ch"><h3>Received vs expense</h3></div><div class="cb">' + chart + '</div></div><div class="card"><div class="ch"><h3>Expense by category</h3></div><div class="cb">' + hbars(Object.keys(cat).map(k => ({ l: k, v: cat[k], cls: 'w' })).sort((a, b) => b.v - a.v), inrS) + '</div></div></div>' +
    '<div class="sec">Category-wise expense report</div>' + tableHTML('cdc', { cols: [{ label: 'Category', k: 'l', fmt: r => '<b>' + esc(r.l) + '</b>' }, { label: 'Entries', r: true, k: 'n' }, { label: 'Amount ₹', r: true, sort: r => r.v, fmt: r => inr(r.v), txt: r => r.v }, { label: 'Share', r: true, sort: r => r.v, fmt: r => pct(r.v, sumA(exp)) + '%', txt: r => pct(r.v, sumA(exp)) + '%' }], rows: () => Object.keys(cat).map(k => ({ id: k, l: k, v: r2(cat[k]), n: exp.filter(e => nm('expenseCategories', e.category) === k).length })), export: 'Cash Category-wise Expense', mod: 'cashdash', emptyTitle: 'No expenses in this period' }) +
    '<div class="sec">Account-wise report</div>' + tableHTML('cda', { cols: [{ label: 'Account', sort: r => r.a.name, fmt: r => '<b>' + esc(r.a.name) + '</b>', txt: r => r.a.name }, { label: 'Holder', fmt: r => esc(r.a.holder), txt: r => r.a.holder }, { label: 'Opening ₹', r: true, sort: r => N(r.a.opening), fmt: r => inr(r.a.opening), txt: r => N(r.a.opening) }, { label: 'Received ₹', r: true, sort: r => r.rc, fmt: r => '<span class="pos">' + inr(r.rc) + '</span>', txt: r => r.rc }, { label: 'Expense ₹', r: true, sort: r => r.ex, fmt: r => '<span class="neg">' + inr(r.ex) + '</span>', txt: r => r.ex }, { label: 'Balance ₹', r: true, sort: r => r.bal, fmt: r => '<b>' + inr(r.bal) + '</b>', txt: r => r.bal }], rows: () => accRows, export: 'Cash Account-wise Report', mod: 'cashdash' }) +
    '<div class="sec">Latest entries</div><div class="card"><div class="tw"><table class="t"><thead><tr><th>Date</th><th>Entry</th><th>Account</th><th>Particulars</th><th class="r">Received</th><th class="r">Expense</th></tr></thead><tbody>' + (live.slice(0, 8).map(e => '<tr class="clk" data-act="cashView" data-a="' + e.id + '"><td>' + fmtDate(e.date) + '</td><td class="mono">' + esc(e.no) + '</td><td>' + esc(accName(e.account)) + '</td><td>' + esc(e.kind === 'Received' ? 'From ' + e.party : nm('expenseCategories', e.category) + ' · ' + e.party) + '</td><td class="r">' + (e.kind === 'Received' ? '<span class="pos">' + inr(e.amount) + '</span>' : '') + '</td><td class="r">' + (e.kind === 'Expense' ? '<span class="neg">' + inr(e.amount) + '</span>' : '') + '</td></tr>').join('') || '<tr><td colspan="6" class="empty">No entries yet</td></tr>') + '</tbody></table></div></div>';
};
ACT.ceAcc = id => { CE.account = id; go('/cash/entries'); };

/* ---------- cash entries with running balance ---------- */
PAGES['/cash/entries'] = () => {
  const accs = optAccounts(), st = cashStatement();
  const sel = CE.account ? DB.cashAccounts.filter(a => a.id === CE.account) : DB.cashAccounts.filter(a => a.active !== false);
  const posted = st.filter(e => e.status === 'Posted' && (!CE.account || e.account === CE.account)), opening = r2(sel.reduce((s, a) => s + N(a.opening), 0)), tr = r2(posted.reduce((s, e) => s + e.inAmt, 0)), te = r2(posted.reduce((s, e) => s + e.outAmt, 0));
  const flt = '<div class="card" style="padding:10px 14px;margin-bottom:14px"><div class="tbar" style="padding:0"><label class="small muted">Account <select data-ce="account"><option value="">All accounts</option>' + accs.map(o => '<option value="' + o.v + '"' + (CE.account === o.v ? ' selected' : '') + '>' + esc(o.l) + '</option>').join('') + '</select></label></div></div>';
  const base = [{ label: 'Action', act: true, nosort: true, fmt: r => abtn('cashView', r.id, 'View') + ((r.status === 'Posted') && can('cashentry', 'delete') ? ' ' + abtn('cashCancel', r.id, 'Cancel', 'danger') : '') },
    { label: 'Date', sort: r => r.date + String(r.seq).padStart(9, '0'), fmt: r => fmtDate(r.date), txt: r => r.date }, { label: 'Entry', k: 'no', fmt: r => '<a href="#" data-act="cashView" data-a="' + r.id + '" class="mono">' + esc(r.no) + '</a>' }, { label: 'Type', k: 'kind', fmt: r => r.kind === 'Received' ? '<span class="badge b-good">Received</span>' : '<span class="badge b-bad">Expense</span>' }, { label: 'Account', sort: r => accName(r.account), fmt: r => esc(accName(r.account)), txt: r => accName(r.account) },
    { label: 'Particulars', nosort: true, fmt: r => esc(r.kind === 'Received' ? 'From ' + r.party : nm('expenseCategories', r.category) + ' · ' + r.party), txt: r => r.kind === 'Received' ? 'From ' + r.party : nm('expenseCategories', r.category) + ' · ' + r.party }, { label: 'Mode', sort: r => nm('paymentModes', r.mode), fmt: r => esc(nm('paymentModes', r.mode)), txt: r => nm('paymentModes', r.mode) }];
  const hist = base.concat([{ label: 'Received ₹', r: true, k: 'inAmt', fmt: r => r.inAmt ? '<span class="pos">' + inr(r.inAmt) + '</span>' : '', txt: r => r.inAmt || '' }, { label: 'Expense ₹', r: true, k: 'outAmt', fmt: r => r.outAmt ? '<span class="neg">' + inr(r.outAmt) + '</span>' : '', txt: r => r.outAmt || '' }, { label: 'Running balance ₹', r: true, nosort: true, fmt: r => r.rb == null ? '<span class="muted">—</span>' : '<span class="runbal">' + inr(CE.account ? r.rb : r.rbAll) + '</span>', txt: r => r.rb == null ? '' : (CE.account ? r.rb : r.rbAll) }, { label: 'Status', k: 'status', fmt: r => badge(r.status) }]);
  return pageHead('Cash Entries', 'Enter money received and expenses. Every entry shows the running balance.', can('cashentry', 'create') ? btn('cashNew', 'Received', ic('plus') + ' Cash received', 'pri') + btn('cashNew', 'Expense', ic('plus') + ' Expense') : '', 'Petty Cash') + flt +
    '<div class="grid g4">' + kpi('Opening balance', inr(opening), CE.account ? accName(CE.account) : 'all accounts', 'k-pri') + kpi('Total received', inr(tr), 'posted entries', 'k-good') + kpi('Total expense', inr(te), 'posted entries', 'k-bad') + kpi('Closing balance', inr(opening + tr - te), 'running balance now', opening + tr - te < 0 ? 'k-bad' : 'k-pri') + '</div>' +
    tableHTML('ceh', { mod: 'cashentry', imp: 'cash', cols: hist, rows: () => st.filter(e => (!CE.account || e.account === CE.account)).reverse(), search: r => r.no + r.party + accName(r.account), filters: [{ k: 'k', label: 'Type', opts: () => ['Received', 'Expense'], get: r => r.kind }, { k: 'c', label: 'Category', opts: () => optM('expenseCategories'), get: r => r.category || '' }, { k: 's', label: 'Status', opts: () => ['Posted', 'Cancelled'], get: r => r.status }], export: 'Cash Entries', mod: 'cashentry', rowCls: r => r.status === 'Posted' ? '' : 'cancelled', pageSize: 12, sort: 1, dir: -1, emptyTitle: 'No cash entries yet', empty: 'Add the first cash received or expense entry.' });
};

/* ---------- machines ---------- */
function machineForm(id) {
  need('machines', id ? 'edit' : 'create'); const m = id ? byId('machines', id) : null;
  openForm({
    title: m ? 'Edit machine ' + m.code : 'Add machine', wide: true,
    values: m ? Object.assign({}, m) : { status: 'Running' },
    fields: [{ n: 'h1', l: 'Machine details', t: 'head' }, { n: 'code', l: 'Machine ID', t: 'text', req: true }, { n: 'name', l: 'Machine name', t: 'text', req: true }, { n: 'type', l: 'Machine type', t: 'select', req: true, opts: () => optM('machineTypes') }, { n: 'dept', l: 'Department', t: 'select', opts: () => optM('departments') }, { n: 'brand', l: 'Brand', t: 'text' }, { n: 'model', l: 'Model', t: 'text' }, { n: 'serial', l: 'Serial no.', t: 'text' }, { n: 'location', l: 'Location', t: 'text' },
      { n: 'h2', l: 'Purchase and warranty', t: 'head' }, { n: 'purchaseDate', l: 'Purchase date', t: 'date' }, { n: 'purchaseAmount', l: 'Purchase amount ₹', t: 'number', min: 0 }, { n: 'supplier', l: 'Purchased from (vendor)', t: 'select', opts: optVendors }, { n: 'invoiceNo', l: 'Invoice no.', t: 'text' }, { n: 'warranty', l: 'Warranty valid till', t: 'date' }, { n: 'guarantee', l: 'Guarantee valid till', t: 'date' }, { n: 'amcVendor', l: 'AMC provider (optional)', t: 'text' }, { n: 'amcTill', l: 'AMC valid till (optional)', t: 'date' },
      { n: 'h3', l: 'Technical and service (all optional)', t: 'head' }, { n: 'capacity', l: 'Capacity / rating', t: 'text', ph: 'e.g. 5 Ton, 15 kW' }, { n: 'installDate', l: 'Installation date', t: 'date' }, { n: 'serviceDays', l: 'Service due every (days)', t: 'number', min: 0 }, { n: 'lastService', l: 'Last service date', t: 'date' }, { n: 'operator', l: 'Operator / person in charge', t: 'text' }, { n: 'insurance', l: 'Insurance policy no.', t: 'text' }, { n: 'insuranceTill', l: 'Insurance valid till', t: 'date' }].concat(m ? [{ n: 'status', l: 'Machine status', t: 'select', noblank: true, opts: () => m.status === 'Retired' ? ['Running', 'Retired'] : ['Auto (from repairs)', 'Retired'] }] : []).concat([{ n: 'h4', l: 'Notes and documents', t: 'head' }, { n: 'remarks', l: 'Remarks', t: 'textarea' }, { n: 'docs', l: 'Documents (manual, warranty card, invoice)', t: 'files' }, { n: 'photo', l: 'Photo', t: 'image' }]),
    onSubmit: v => { run(() => saveMachine(v, id), id ? 'Machine updated' : 'Machine added'); }
  });
}
ACT.mcNew = () => machineForm(); ACT.mcEdit = id => { closeAllOv(); machineForm(id); };
function jobForm(machineId, jobId) {
  need('machines', jobId ? 'edit' : 'create'); const j = jobId ? byId('jobs', jobId) : null; if (j && !jobOpen(j)) throw new Error('Only open repairs can be edited');
  const m0 = machineId ? byId('machines', machineId) : (j ? byId('machines', j.machine) : null);
  openForm({
    title: (j ? 'Update repair ' + j.no : 'Repair / maintenance entry') + (m0 ? ' · ' + m0.name : ''), wide: true, note: 'Spare parts are deducted from stock when the repair is marked <b>Completed</b>.',
    values: j ? Object.assign({}, j) : { machine: m0 ? m0.id : '', date: today(), status: 'Open', spares: [] },
    fields: [{ n: 'machine', l: 'Machine', t: 'select', req: true, opts: optMachines, ro: !!m0 }, { n: 'date', l: 'Start date', t: 'date', req: true }, { n: 'type', l: 'Maintenance type', t: 'select', req: true, opts: () => optM('maintTypes') }, { n: 'status', l: 'Status', t: 'select', req: true, noblank: true, reload: true, opts: () => ['Open', 'In Progress', 'Completed'] },
      { n: 'problem', l: 'Problem / work to be done', t: 'textarea', req: true }, { n: 'action', l: 'Action taken', t: 'textarea' }, { n: 'technician', l: 'Technician', t: 'text' }, { n: 'endDate', l: 'Completion date', t: 'date', showIf: v => v.status === 'Completed' }, { n: 'downtime', l: 'Downtime (hours)', t: 'number', min: 0 }, { n: 'labour', l: 'Labour cost ₹', t: 'number', min: 0 }, { n: 'other', l: 'Other cost ₹', t: 'number', min: 0 }, { n: 'tot', l: 'Total cost', t: 'out' },
      { n: 'spares', l: 'Spare parts used', t: 'lines', addLabel: 'Add spare part', blank: () => ({ item: '', qty: '', wh: '' }), cols: [{ n: 'item', l: 'Spare part', t: 'select', w: '38%', opts: () => optItems(i => i.type === 'Spare Part' || i.type === 'Consumable'), onChange: r => { r.wh = r.wh || defWh(r.item); } }, { n: 'avail', l: 'In stock', t: 'calc', calc: r => r.item ? qty(bal(r.item, r.wh)) + ' ' + esc(unitOf(r.item)) : '' }, { n: 'qty', l: 'Quantity', t: 'number', w: '16%' }, { n: 'wh', l: 'Taken from', t: 'select', opts: () => optWh() }] }, { n: 'remarks', l: 'Remarks', t: 'text', full: true }],
    calc: v => ({ tot: inr(N(v.labour) + N(v.other) + (FS.rows.spares || []).reduce((s, r) => s + N(r.qty) * N((byId('items', r.item) || {}).cost), 0)) + ' <span class="muted small">(labour + other + spares at average cost)</span>' }),
    onSubmit: v => { if (m0) v.machine = m0.id; run(() => saveJob(v, jobId), v.status === 'Completed' ? 'Repair completed and machine is running' : 'Repair entry saved'); }
  });
}
ACT.mcRepair = id => { closeAllOv(); jobForm(id); }; ACT.jobEdit = id => { closeAllOv(); jobForm(null, id); };
ACT.jobCancel = id => { closeAllOv(); const j = byId('jobs', id); cancelForm({ mod: 'machines', title: 'Cancel repair ' + j.no, note: j.status === 'Completed' ? 'Spare parts used are returned to stock.' : '', fn: v => cancelJob(id, v), done: 'Repair cancelled' }); };
ACT.jobView = id => {
  const j = byId('jobs', id), m = byId('machines', j.machine);
  openView('Repair ' + esc(j.no) + ' ' + badge(j.status), kv([['Machine', m.code + ' · ' + m.name], ['Type', nm('maintTypes', j.type)], ['Start date', fmtDate(j.date)], ['Completed', fmtDate(j.endDate)], ['Technician', j.technician], ['Downtime', j.downtime ? j.downtime + ' hours' : '—'], ['Problem', j.problem], ['Action taken', j.action], ['Labour', inr(j.labour)], ['Other cost', inr(j.other)], ['Spares', inr(j.spareCost)], ['Total cost', inr(jobCost(j))], ['Remarks', j.remarks]]) + (j.cancelReason ? '<p class="small" style="color:var(--bad)"><b>Cancelled:</b> ' + esc(j.cancelReason) + '</p>' : '') + '<div class="sec">Spare parts</div>' + (j.spares.length ? linesTable(['Part', 'Unit', 'Quantity', 'From'], j.spares.map(s => [esc(itemLbl(s.item)), esc(unitOf(s.item)), qty(s.qty), esc(nm('warehouses', s.wh))]), [2]) : '<p class="muted">No spare parts used.</p>'),
    (jobOpen(j) && can('machines', 'edit') ? btn('jobEdit', id, 'Update repair', 'pri') : '') + (j.status !== 'Cancelled' && can('machines', 'delete') ? btn('jobCancel', id, 'Cancel repair', 'danger') : ''));
};
ACT.mcView = id => {
  const m = byId('machines', id), jobs = DB.jobs.filter(j => j.machine === id && j.status !== 'Cancelled');
  openView(esc(m.code) + ' · ' + esc(m.name) + ' ' + badge(m.status), (m.photo ? '<img class="img" alt="" src="' + m.photo + '" style="max-height:170px;margin-bottom:12px">' : '') + kv([['Type', nm('machineTypes', m.type)], ['Brand / model', (m.brand + ' ' + m.model).trim()], ['Serial no.', m.serial], ['Department', nm('departments', m.dept)], ['Location', m.location], ['Purchase date', fmtDate(m.purchaseDate)], ['Purchase amount', m.purchaseAmount ? inr(m.purchaseAmount) : ''], ['Purchased from', m.supplier ? nm('vendors', m.supplier) : ''], ['Invoice no.', m.invoiceNo], ['Warranty till', fmtDate(m.warranty)], ['Guarantee till', fmtDate(m.guarantee)], ['AMC', [m.amcVendor, m.amcTill ? 'till ' + fmtDate(m.amcTill) : ''].filter(Boolean).join(' · ')], ['Capacity / rating', m.capacity], ['Installed on', fmtDate(m.installDate)], ['Service every', m.serviceDays ? m.serviceDays + ' days' : ''], ['Last service', fmtDate(m.lastService)], ['Operator', m.operator], ['Insurance', [m.insurance, m.insuranceTill ? 'till ' + fmtDate(m.insuranceTill) : ''].filter(Boolean).join(' · ')], ['Documents', attChips(m.docs), 1], ['Lifetime repair cost', inr(machineCost(id))], ['Remarks', m.remarks]]) + '<div class="sec">Repair history (' + jobs.length + ')</div>' + (jobs.length ? linesTable(['Job', 'Date', 'Type', 'Problem', 'Cost', 'Status'], jobs.map(j => ['<a href="#" data-act="jobView" data-a="' + j.id + '" class="mono">' + esc(j.no) + '</a>', fmtDate(j.date), esc(nm('maintTypes', j.type)), esc(j.problem), inr(jobCost(j)), badge(j.status)]), [4]) : '<p class="muted">No repairs recorded.</p>'),
    (can('machines', 'create') ? btn('mcRepair', id, 'Repair / service entry', 'pri') : '') + (can('machines', 'edit') ? btn('mcEdit', id, 'Edit machine') : ''));
};
const warrantyBadge = m => m.warranty ? (m.warranty < today() ? ' <span class="badge b-bad">Expired</span>' : diffDays(m.warranty, today()) < 60 ? ' <span class="badge b-warn">Ends soon</span>' : '') : '';
const jobCols = tab => [{ label: 'Action', act: true, nosort: true, fmt: r => tab === 'pend' ? (can('machines', 'edit') ? abtn('jobEdit', r.id, 'Update', 'pri') + ' ' : '') + (can('machines', 'delete') ? abtn('jobCancel', r.id, 'Cancel', 'danger') : '') : abtn('jobView', r.id, 'View') },
  { label: 'Job no.', k: 'no', fmt: r => '<a href="#" data-act="jobView" data-a="' + r.id + '" class="mono">' + esc(r.no) + '</a>' }, { label: 'Date', k: 'date', fmt: r => fmtDate(r.date), txt: r => r.date }, { label: 'Machine', sort: r => nm('machines', r.machine), fmt: r => esc(nm('machines', r.machine)), txt: r => nm('machines', r.machine) }, { label: 'Type', sort: r => nm('maintTypes', r.type), fmt: r => esc(nm('maintTypes', r.type)), txt: r => nm('maintTypes', r.type) }, { label: 'Problem', k: 'problem', fmt: r => '<span class="small">' + esc(r.problem) + '</span>' }, { label: 'Technician', k: 'technician' },
  tab === 'pend' ? { label: 'Open for', r: true, sort: r => diffDays(today(), r.date), fmt: r => diffDays(today(), r.date) + ' days', txt: r => diffDays(today(), r.date) } : { label: 'Cost ₹', r: true, sort: r => jobCost(r), fmt: r => inr(jobCost(r)), txt: r => jobCost(r) }, { label: 'Status', k: 'status', fmt: r => badge(r.status) }];
PAGES['/maintenance/machines'] = () => {
  const tab = tabCur('mc', 'all'), pend = DB.jobs.filter(jobOpen);
  const tabs = '<div class="tabs" role="tablist">' + [['all', 'All Machines', ''], ['pend', 'Pending', pend.length], ['hist', 'History', '']].map(t => '<button role="tab" class="' + (tab === t[0] ? 'on' : '') + '" data-act="tab" data-a="mc" data-t="' + t[0] + '">' + t[1] + (t[2] ? '<span class="n">' + t[2] + '</span>' : '') + '</button>').join('') + '</div>';
  const body = tab === 'all' ? tableHTML('mca', { cols: [{ label: 'Action', act: true, nosort: true, fmt: r => (can('machines', 'create') && r.status !== 'Retired' ? abtn('mcRepair', r.id, ic('wrench') + ' Repair / Service', 'pri') + ' ' : '') + (can('machines', 'edit') ? abtn('mcEdit', r.id, 'Edit') : '') },
      { label: 'Machine ID', k: 'code', fmt: r => '<a href="#" data-act="mcView" data-a="' + r.id + '" class="mono">' + esc(r.code) + '</a>', txt: r => r.code }, { label: 'Name', k: 'name', fmt: r => '<b>' + esc(r.name) + '</b>' }, { label: 'Type', sort: r => nm('machineTypes', r.type), fmt: r => esc(nm('machineTypes', r.type)), txt: r => nm('machineTypes', r.type) }, { label: 'Brand / model', sort: r => r.brand, fmt: r => esc((r.brand + ' ' + r.model).trim()), txt: r => (r.brand + ' ' + r.model).trim() }, { label: 'Department', sort: r => nm('departments', r.dept), fmt: r => esc(nm('departments', r.dept)), txt: r => nm('departments', r.dept) }, { label: 'Location', k: 'location' },
      { label: 'Warranty till', sort: r => r.warranty || '', fmt: r => fmtDate(r.warranty) + warrantyBadge(r), txt: r => r.warranty }, { label: 'Last repair', sort: r => lastJob(r.id), fmt: r => fmtDate(lastJob(r.id)), txt: r => lastJob(r.id) }, { label: 'Repair cost ₹', r: true, sort: r => machineCost(r.id), fmt: r => inr(machineCost(r.id)), txt: r => machineCost(r.id) }, { label: 'Status', k: 'status', fmt: r => badge(r.status) }],
      rows: () => DB.machines, search: r => r.code + r.name + r.brand + r.model + r.serial, filters: [{ k: 't', label: 'Type', opts: () => optM('machineTypes'), get: r => r.type }, { k: 's', label: 'Status', opts: () => ['Running', 'Under Maintenance', 'Breakdown', 'Retired'], get: r => r.status }], export: 'Machines', mod: 'machines', emptyTitle: 'No machines yet', empty: 'Add your first machine.' })
    : tableHTML('mj' + tab, { cols: jobCols(tab), rows: () => DB.jobs.filter(j => tab === 'pend' ? jobOpen(j) : !jobOpen(j)), search: r => r.no + r.problem + nm('machines', r.machine) + r.technician, filters: [{ k: 'm', label: 'Machine', opts: optMachines, get: r => r.machine }, { k: 't', label: 'Type', opts: () => optM('maintTypes'), get: r => r.type }], export: 'Repairs ' + (tab === 'pend' ? 'Pending' : 'History'), mod: 'machines', rowCls: r => r.status === 'Cancelled' ? 'cancelled' : '', emptyTitle: tab === 'pend' ? 'No pending repairs' : 'No repair history yet', empty: tab === 'pend' ? 'All machines are running.' : 'Completed repairs appear here.' });
  return pageHead('Machines and Repairs', 'All machines in one place. Use the Repair / Service button on a machine to log work done on it.', can('machines', 'create') ? btn('mcNew', null, ic('plus') + ' Add machine', 'pri') : '', 'Maintenance') + tabs + body;
};
const lastJob = id => { const j = DB.jobs.filter(x => x.machine === id && x.status === 'Completed').sort((a, b) => (b.endDate || b.date).localeCompare(a.endDate || a.date))[0]; return j ? (j.endDate || j.date) : ''; };

/* ---------- maintenance dashboard ---------- */
PAGES['/maintenance'] = () => {
  const B = mkBuckets(DF.from, DF.to), done = DB.jobs.filter(j => j.status === 'Completed' && inDF(j.endDate || j.date)), open = DB.jobs.filter(jobOpen), ms = DB.machines.filter(m => m.status !== 'Retired'), sumJ = (a, f) => r2(a.reduce((s, j) => s + f(j), 0));
  const byM = {}, byT = {}; done.forEach(j => { const n = nm('machines', j.machine); byM[n] = (byM[n] || 0) + jobCost(j); const t = nm('maintTypes', j.type); byT[t] = (byT[t] || 0) + 1; });
  const chart = barChart(B.map(b => b.label), [{ name: 'Repair cost', data: B.map(b => sumJ(done.filter(j => (j.endDate || j.date) >= b.from && (j.endDate || j.date) <= b.to), jobCost)), color: 'var(--c3)' }], { fmt: v => inrS(v).replace('₹', '') });
  const rows = DB.machines.map(m => { const j = done.filter(x => x.machine === m.id); return { id: m.id, m, jobs: j.length, bd: j.filter(isBreakdown).length, down: r3(sumJ(j, x => N(x.downtime))), lab: sumJ(j, x => N(x.labour)), sp: sumJ(j, x => N(x.spareCost)), oth: sumJ(j, x => N(x.other)), tot: sumJ(j, jobCost) }; });
  return pageHead('Maintenance Dashboard', 'Machine health and repair cost report.', can('machines', 'create') ? btn('go', '/maintenance/machines', 'Open machines', 'pri') : '', 'Maintenance') + dfBar() +
    '<div class="grid g4">' + kpi('Machines', ms.length, ms.filter(m => m.status === 'Running').length + ' running', 'k-pri', '/maintenance/machines') + kpi('Breakdown', ms.filter(m => m.status === 'Breakdown').length, 'machines stopped', ms.some(m => m.status === 'Breakdown') ? 'k-bad' : 'k-good', '/maintenance/machines') + kpi('Under maintenance', ms.filter(m => m.status === 'Under Maintenance').length, 'being serviced', 'k-warn', '/maintenance/machines') + kpi('Pending repairs', open.length, 'open or in progress', open.length ? 'k-warn' : 'k-good', '/maintenance/machines') + '</div>' +
    '<div class="grid g4" style="margin-top:14px">' + kpi('Repairs completed', done.length, 'in period', 'k-good') + kpi('Repair cost', inr(sumJ(done, jobCost)), 'labour, spares and other', 'k-bad') + kpi('Downtime', qty(sumJ(done, j => N(j.downtime))) + ' h', 'hours lost in period', 'k-warn') + kpi('Spare parts cost', inr(sumJ(done, j => N(j.spareCost))), 'taken from stock', 'k-pri') + '</div>' +
    '<div class="grid gt" style="margin-top:14px"><div class="card"><div class="ch"><h3>Repair cost trend</h3></div><div class="cb">' + chart + '</div></div><div class="card"><div class="ch"><h3>Cost by machine</h3></div><div class="cb">' + hbars(Object.keys(byM).map(k => ({ l: k, v: byM[k], cls: 'w' })).sort((a, b) => b.v - a.v).slice(0, 6), inrS) + '</div></div></div>' +
    '<div class="sec">Pending repairs</div><div class="card"><div class="tw"><table class="t"><thead><tr><th>Action</th><th>Job no.</th><th>Machine</th><th>Type</th><th>Problem</th><th class="r">Open for</th><th>Status</th></tr></thead><tbody>' + (open.map(j => '<tr><td class="act">' + (can('machines', 'edit') ? abtn('jobEdit', j.id, 'Update', 'pri') : '') + '</td><td class="mono">' + esc(j.no) + '</td><td>' + esc(nm('machines', j.machine)) + '</td><td>' + esc(nm('maintTypes', j.type)) + '</td><td class="small">' + esc(j.problem) + '</td><td class="r">' + diffDays(today(), j.date) + ' days</td><td>' + badge(j.status) + '</td></tr>').join('') || '<tr><td colspan="7" class="empty">No pending repairs. All machines are running.</td></tr>') + '</tbody></table></div></div>' +
    '<div class="sec">Machine-wise maintenance report</div>' + tableHTML('mdm', { cols: [{ label: 'Machine', sort: r => r.m.name, fmt: r => '<b>' + esc(r.m.code) + '</b> ' + esc(r.m.name), txt: r => r.m.code + ' ' + r.m.name }, { label: 'Status', sort: r => r.m.status, fmt: r => badge(r.m.status), txt: r => r.m.status }, { label: 'Repairs', r: true, k: 'jobs' }, { label: 'Breakdowns', r: true, k: 'bd' }, { label: 'Downtime h', r: true, k: 'down' }, { label: 'Labour ₹', r: true, sort: r => r.lab, fmt: r => inr(r.lab), txt: r => r.lab }, { label: 'Spares ₹', r: true, sort: r => r.sp, fmt: r => inr(r.sp), txt: r => r.sp }, { label: 'Other ₹', r: true, sort: r => r.oth, fmt: r => inr(r.oth), txt: r => r.oth }, { label: 'Total ₹', r: true, sort: r => r.tot, fmt: r => '<b>' + inr(r.tot) + '</b>', txt: r => r.tot }], rows: () => rows, export: 'Maintenance Machine-wise Report', mod: 'mdash', pageSize: 8 });
};

/* --- pages_admin.js --- */
/* ===================== Masters, reports (shown on the dashboard), settings ===================== */
const pickFields = (fields, v) => { const o = {}; fields.forEach(f => { if (['head', 'html', 'out', 'lines'].indexOf(f.t) < 0) o[f.n] = f.t === 'number' ? N(v[f.n]) : f.t === 'checkbox' ? !!v[f.n] : (typeof v[f.n] === 'string' ? v[f.n].trim() : v[f.n]); }); return o; };
const usedIn = id => { const s = '"' + id + '"'; return COLS.some(c => JSON.stringify(DB[c]).indexOf(s) >= 0) || (DB.balances && JSON.stringify(Object.keys(DB.balances)).indexOf(id) >= 0); };
const usageNote = (col, id) => usedIn(id) ? '<span class="badge b-info">In use</span>' : '<span class="muted small">Not used</span>';

/* ---------- masters ---------- */
const ITEM_TYPES = ['Raw Material', 'Packing Material', 'Consumable', 'Spare Part', 'Finished Good'];
const simple = (label, col, hint, one) => ({ label, col, hint, one: one || label.replace(/ies$/, 'y').replace(/s$/, '').toLowerCase(), uniq: 'name', fields: () => [{ n: 'name', l: 'Name', t: 'text', req: true }, { n: 'active', l: '', t: 'checkbox', cb: 'Active (shown in dropdowns)' }], cols: () => [{ label: 'Name', k: 'name', fmt: r => '<b>' + esc(r.name) + '</b>' }] });
const party = (label, col, one) => ({ label, col, one, uniq: 'name', wide: true, fields: () => [{ n: 'name', l: 'Name', t: 'text', req: true }, { n: 'contact', l: 'Contact person', t: 'text' }, { n: 'phone', l: 'Phone', t: 'text' }, { n: 'email', l: 'Email', t: 'text' }, { n: 'gst', l: 'GSTIN', t: 'text' }, { n: 'city', l: 'City', t: 'text' }, { n: 'address', l: 'Address', t: 'text', full: true }, { n: 'active', l: '', t: 'checkbox', cb: 'Active' }], cols: () => [{ label: 'Name', k: 'name', fmt: r => '<b>' + esc(r.name) + '</b>' }, { label: 'Contact', k: 'contact' }, { label: 'Phone', k: 'phone' }, { label: 'GSTIN', k: 'gst', fmt: r => '<span class="mono">' + esc(r.gst) + '</span>' }, { label: 'City', k: 'city' }] });
const MDEF = {
  items: { label: 'Items', one: 'item', col: 'items', uniq: 'code', wide: true, defaults: { min: 0, maxLevel: 0, leadTime: 0, safetyStock: 0, moq: 0, cost: 0, price: 0, taxPct: 18, bom: [] },
    fields: () => [{ n: 'h1', l: 'Item details', t: 'head' }, { n: 'code', l: 'Item code', t: 'text', req: true }, { n: 'name', l: 'Item name', t: 'text', req: true }, { n: 'type', l: 'Category', t: 'select', req: true, noblank: true, reload: true, opts: () => ITEM_TYPES }, { n: 'unit', l: 'Unit', t: 'select', req: true, opts: () => optM('units') }, { n: 'wh', l: 'Default warehouse', t: 'select', req: true, opts: optWh }, { n: 'photo', l: 'Item image', t: 'image' }, { n: 'hsn', l: 'HSN / SAC code', t: 'text' },
      { n: 'h2', l: 'Replenishment planning', t: 'head' }, { n: 'min', l: 'Reorder level', t: 'number', min: 0 }, { n: 'maxLevel', l: 'Maximum stock level', t: 'number', min: 0 }, { n: 'leadTime', l: 'Lead time (days)', t: 'number', min: 0 }, { n: 'safetyStock', l: 'Safety stock', t: 'number', min: 0 }, { n: 'moq', l: 'Minimum order quantity (MOQ)', t: 'number', min: 0 },
      { n: 'h3', l: 'Tax and price', t: 'head' }, { n: 'taxPct', l: 'GST % (default on orders)', t: 'number', min: 0 }, { n: 'cost', l: 'Purchase / average cost ₹', t: 'number', min: 0 }, { n: 'price', l: 'Selling price ₹', t: 'number', min: 0 }, { n: 'active', l: '', t: 'checkbox', cb: 'Active' },
      { n: 'bom', l: 'Bill of material (quantity of each material needed for 1 unit)', t: 'lines', showIf: v => v.type === 'Finished Good', addLabel: 'Add material', blank: () => ({ item: '', qty: '' }), cols: [{ n: 'item', l: 'Material', t: 'select', w: '50%', opts: () => optItems(i => i.type !== 'Finished Good') }, { n: 'unit', l: 'Unit', t: 'calc', calc: r => esc(unitOf(r.item)) }, { n: 'qty', l: 'Qty per unit', t: 'number' }] }],
    cols: () => [{ label: 'Code', k: 'code', fmt: r => '<b class="mono">' + esc(r.code) + '</b>' }, { label: 'Name', k: 'name' }, { label: 'Category', k: 'type', fmt: r => badge(r.type) }, { label: 'HSN', k: 'hsn', fmt: r => '<span class="mono">' + esc(r.hsn || '') + '</span>' }, { label: 'GST', r: true, sort: r => N(r.taxPct), fmt: r => N(r.taxPct) + '%', txt: r => N(r.taxPct) }, { label: 'Unit', fmt: r => esc(nm('units', r.unit)), txt: r => nm('units', r.unit) }, { label: 'Reorder level', r: true, k: 'min', fmt: r => qty(r.min) }, { label: 'Max level', r: true, sort: r => r.maxLevel, fmt: r => N(r.maxLevel) ? qty(r.maxLevel) : '—', txt: r => N(r.maxLevel) || '' }, { label: 'Cost ₹', r: true, k: 'cost', fmt: r => inr(r.cost), txt: r => r.cost }, { label: 'Price ₹', r: true, k: 'price', fmt: r => inr(r.price), txt: r => r.price }, { label: 'On hand', r: true, sort: r => onHand(r.id), fmt: r => qty(onHand(r.id)), txt: r => onHand(r.id) }],
    clean: (v) => { if (N(v.maxLevel) > 0 && N(v.maxLevel) < N(v.min)) throw new Error('Maximum stock level must be at least the reorder level'); if (v.type === 'Finished Good') { const seen = {}; v.bom = (v.bom || []).filter(b => b.item || N(b.qty)).map(b => { if (!b.item || !(N(b.qty) > 0)) throw new Error('Complete every BOM line (material and quantity)'); if (seen[b.item]) throw new Error('A material is listed twice in the BOM'); seen[b.item] = 1; return { item: b.item, qty: N(b.qty) }; }); } else v.bom = []; } },
  vendors: party('Vendors', 'vendors', 'vendor'), customers: party('Customers', 'customers', 'customer'),
  warehouses: { label: 'Warehouses', one: 'warehouse', col: 'warehouses', uniq: 'code', fields: () => [{ n: 'code', l: 'Code', t: 'text', req: true }, { n: 'name', l: 'Name', t: 'text', req: true }, { n: 'active', l: '', t: 'checkbox', cb: 'Active' }], cols: () => [{ label: 'Code', k: 'code', fmt: r => '<b class="mono">' + esc(r.code) + '</b>' }, { label: 'Name', k: 'name' }, { label: 'Stock value', r: true, sort: r => stockValue(r.id), fmt: r => inr(stockValue(r.id)), txt: r => r2(stockValue(r.id)) }] },
  units: simple('Units', 'units'), paymentTerms: simple('Payment terms', 'paymentTerms', 'Shown as a dropdown on purchase and sales orders.', 'payment term'), departments: simple('Departments', 'departments'), shifts: simple('Shifts', 'shifts'),
  expenseCategories: simple('Expense categories', 'expenseCategories'), paymentModes: simple('Payment modes', 'paymentModes'),
  cashAccounts: { label: 'Cash accounts', one: 'cash account', col: 'cashAccounts', uniq: 'name', fields: () => [{ n: 'name', l: 'Account name', t: 'text', req: true }, { n: 'holder', l: 'Held by', t: 'text', req: true }, { n: 'opening', l: 'Opening balance ₹', t: 'number', min: 0 }, { n: 'active', l: '', t: 'checkbox', cb: 'Active' }], cols: () => [{ label: 'Account', k: 'name', fmt: r => '<b>' + esc(r.name) + '</b>' }, { label: 'Held by', k: 'holder' }, { label: 'Opening ₹', r: true, k: 'opening', fmt: r => inr(r.opening), txt: r => r.opening }, { label: 'Balance ₹', r: true, sort: r => cashBal(r.id), fmt: r => '<b>' + inr(cashBal(r.id)) + '</b>', txt: r => cashBal(r.id) }], lock: r => DB.cashEntries.some(e => e.account === r.id) ? 'opening' : '' },
  machineTypes: simple('Machine types', 'machineTypes'), maintTypes: simple('Maintenance types', 'maintTypes', 'Include the word "Breakdown" in a type so machines using it show as Breakdown.'), returnReasons: simple('Return reasons', 'returnReasons'), cancelReasons: simple('Cancel reasons', 'cancelReasons'), stockReasons: simple('Stock adjustment reasons', 'stockReasons')
};
const MST = { cur: 'items' };
function saveMaster(key, v, id) {
  const d = MDEF[key];
  return tx(() => {
    need('masters', id ? 'edit' : 'create');
    d.fields().forEach(f => { if (f.req && f.t !== 'lines' && (v[f.n] === '' || v[f.n] == null) && !(f.showIf && !f.showIf(v))) throw new Error(f.l + ' is required'); });
    const k = d.uniq, val = String(v[k] || '').trim().toLowerCase();
    if (DB[d.col].some(x => String(x[k] || '').toLowerCase() === val && x.id !== id)) throw new Error('A record with this ' + k + ' already exists');
    if (d.clean) d.clean(v);
    let r = id ? byId(d.col, id) : null; if (!r) { r = { id: uid() }; DB[d.col].push(r); }
    const lockField = d.lock && id ? d.lock(r) : ''; const data = pickFields(d.fields().concat(d.clean ? [{ n: 'bom', t: 'x' }] : []), v); if (d.clean) data.bom = v.bom; if (lockField) delete data[lockField];
    Object.assign(r, data); if (key === 'items' && !id) r.bom = r.bom || [];
    log(id ? 'Updated' : 'Created', 'Master · ' + d.label, r.name || r.code, ''); return r;
  });
}
function deleteMaster(key, id) {
  return tx(() => {
    need('masters', 'delete'); const d = MDEF[key], r = byId(d.col, id);
    if (usedIn(id)) throw new Error('This record is already used in transactions, so it cannot be deleted. Edit it and untick Active to hide it from dropdowns.');
    if (key === 'warehouses' && DB.warehouses.length <= 1) throw new Error('Keep at least one warehouse');
    DB[d.col] = DB[d.col].filter(x => x.id !== id); log('Deleted', 'Master · ' + d.label, r.name || r.code, ''); return r;
  });
}
function mstForm(key, id) {
  const d = MDEF[key]; need('masters', id ? 'edit' : 'create'); const rec = id ? byId(d.col, id) : null, lock = rec && d.lock ? d.lock(rec) : '';
  openForm({ title: (id ? 'Edit ' : 'New ') + (d.one || d.label.toLowerCase()), wide: !!d.wide, note: (d.hint || '') + (lock ? ' The opening balance is locked because entries already exist.' : ''), values: rec ? JSON.parse(JSON.stringify(rec)) : Object.assign({ active: true }, JSON.parse(JSON.stringify(d.defaults || {}))), fields: d.fields().map(f => f.n === lock ? Object.assign({}, f, { ro: true }) : f), onSubmit: v => { run(() => saveMaster(key, v, id), d.label + ' saved'); } });
}
ACT.mstNew = () => mstForm(MST.cur); ACT.mstEdit = id => mstForm(MST.cur, id);
ACT.mstDel = id => { const d = MDEF[MST.cur], r = byId(d.col, id); confirmBox({ title: 'Delete ' + (r.name || r.code) + '?', msg: 'This cannot be undone. Records already used in transactions cannot be deleted.', ok: 'Delete', danger: true, onOk: () => { deleteMaster(MST.cur, id); toast('Deleted'); render(); } }); };
ACT.mstToggle = id => { try { run(() => tx(() => { need('masters', 'edit'); const r = byId(MDEF[MST.cur].col, id); r.active = r.active === false; log('Updated', 'Master · ' + MDEF[MST.cur].label, r.name || r.code, r.active ? 'Activated' : 'Deactivated'); })); } catch (e) { toast(e.message, 'err'); } };
ACT.mstTab = (k, el) => { MST.cur = el.dataset.t; render(); };
const MGROUPS = [['Parties', 'users', ['vendors', 'customers']], ['Items and stores', 'box', ['items', 'units', 'warehouses']], ['Orders', 'file', ['paymentTerms', 'returnReasons', 'cancelReasons', 'stockReasons']], ['Production and maintenance', 'wrench', ['departments', 'shifts', 'machineTypes', 'maintTypes']], ['Petty cash', 'wallet', ['cashAccounts', 'paymentModes', 'expenseCategories']]];
PAGES['/masters'] = () => {
  const k = MST.cur, d = MDEF[k], rows = DB[d.col], act = DB[d.col].filter(x => x.active !== false).length;
  const nav = MGROUPS.map(g => '<div class="mg"><div class="mgt">' + esc(g[0]) + '</div>' + g[2].map(x => '<button class="mi' + (x === k ? ' on' : '') + '" data-act="mstTab" data-t="' + x + '"><span>' + esc(MDEF[x].label) + '</span><em>' + DB[MDEF[x].col].length + '</em></button>').join('') + '</div>').join('');
  const sel = '<select class="mstsel" data-mstsel aria-label="Choose master">' + MGROUPS.map(g => '<optgroup label="' + esc(g[0]) + '">' + g[2].map(x => '<option value="' + x + '"' + (x === k ? ' selected' : '') + '>' + esc(MDEF[x].label) + ' (' + DB[MDEF[x].col].length + ')</option>').join('') + '</optgroup>').join('') + '</select>';
  return pageHead('Masters', 'Set up the lists once. Every dropdown across the app reads from here.', '', 'Setup') +
    '<div class="mgrid"><aside class="mnav" aria-label="Masters">' + nav + '</aside><section class="mmain">' + sel +
    '<div class="mhead"><div><h3>' + esc(d.label) + '</h3><div class="small muted">' + rows.length + ' record' + (rows.length === 1 ? '' : 's') + ' · ' + act + ' active' + (d.hint ? ' · ' + esc(d.hint) : '') + '</div></div><div class="mact">' + (can('masters', 'create') ? btn('mstImp', null, ic('upload') + ' Import') + btn('mstNew', null, ic('plus') + ' Add ' + (d.one || d.label.toLowerCase()), 'pri') : '') + '</div></div>' +
    tableHTML('mst_' + k, { cols: [{ label: 'Action', act: true, nosort: true, fmt: r => (can('masters', 'edit') ? abtn('mstEdit', r.id, 'Edit') : '') + (can('masters', 'delete') ? ' ' + abtn('mstDel', r.id, 'Delete', 'danger') : '') }].concat(d.cols(), [{ label: 'Used', nosort: true, fmt: r => usageNote(d.col, r.id), txt: r => usedIn(r.id) ? 'In use' : 'Not used' }, { label: 'Active', sort: r => r.active === false ? 1 : 0, fmt: r => '<label class="sw" title="' + (can('masters', 'edit') ? 'Switch on or off' : 'No permission') + '"><input type="checkbox" data-act="mstToggle" data-a="' + r.id + '"' + (r.active === false ? '' : ' checked') + (can('masters', 'edit') ? '' : ' disabled') + '><i></i></label>', txt: r => r.active === false ? 'Inactive' : 'Active' }]), rows: () => rows, search: r => Object.keys(r).map(x => typeof r[x] === 'string' ? r[x] : '').join(' '), export: 'Master ' + d.label, mod: 'masters', pageSize: 12, emptyTitle: 'Nothing here yet', empty: 'Add the first record, or import a list from Excel.' }) + '</section></div>';
};
document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.mstsel !== undefined) { MST.cur = e.target.value; render(); } });

/* ---------- reports ---------- */
const REP = { group: 'Purchase', cur: 'po-reg' };
const inRep = d => inDF(d);
const R = (id, group, name, desc, cols, rows, o) => Object.assign({ id, group, name, desc, cols, rows, date: true, num: [], sum: [] }, o || {});
const itl = i => itemLbl(i);
const REPORTS = [
  R('po-reg', 'Purchase', 'Purchase Order Register', 'Every PO with ordered, received, pending and returned quantity', ['PO no.', 'Date', 'Vendor', 'PO qty', 'Received', 'Pending', 'Returned', 'Value (₹)', 'Expected', 'Status'], () => DB.pos.filter(p => inRep(p.date)).map(p => { const s = poStats(p); return [p.no, p.date, nm('vendors', p.vendor), s.ordered, s.received, s.pending, s.returned, s.value, p.expected, p.status]; }), { num: [3, 4, 5, 6, 7], sum: [3, 4, 5, 6, 7] }),
  R('po-pend', 'Purchase', 'Pending Purchase Orders', 'Open orders with quantity still to receive', ['PO no.', 'Vendor', 'Item', 'Ordered', 'Received', 'Pending', 'Expected', 'Days late'], () => { const r = []; DB.pos.filter(poOpen).forEach(p => p.items.forEach(l => { if (pendQ(l, l.received) > 0) r.push([p.no, nm('vendors', p.vendor), itl(l.item), l.qty, l.received, pendQ(l, l.received), l.exp, l.exp && l.exp < today() ? diffDays(today(), l.exp) : 0]); })); return r; }, { date: false, num: [3, 4, 5, 7], sum: [3, 4, 5] }),
  R('po-vendor', 'Purchase', 'Vendor-wise Purchase', 'Ordered, received, pending and returned per vendor', ['Vendor', 'POs', 'PO qty', 'Received', 'Pending', 'Returned', 'Value (₹)'], () => DB.vendors.map(v => { const a = DB.pos.filter(p => p.vendor === v.id && inRep(p.date) && p.status !== 'Cancelled').map(poStats); return [v.name, a.length, r3(a.reduce((s, x) => s + x.ordered, 0)), r3(a.reduce((s, x) => s + x.received, 0)), r3(a.reduce((s, x) => s + x.pending, 0)), r3(a.reduce((s, x) => s + x.returned, 0)), r2(a.reduce((s, x) => s + x.value, 0))]; }).filter(r => r[1]), { num: [1, 2, 3, 4, 5, 6], sum: [1, 2, 3, 4, 5, 6] }),
  R('rcv-reg', 'Purchase', 'Material Receiving Register', 'Item-wise receipts', ['Receipt', 'Date', 'PO', 'Vendor', 'Item', 'Qty', 'Challan', 'Warehouse', 'Status'], () => { const r = []; DB.receipts.filter(x => inRep(x.date)).forEach(x => x.lines.forEach(l => r.push([x.no, x.date, x.poNo, nm('vendors', x.vendor), itl(l.item), l.qty, x.challan, nm('warehouses', x.wh), x.status]))); return r; }, { num: [5] }),
  R('prn-reg', 'Purchase', 'Purchase Return Register', 'Material returned to vendors', ['Return', 'Date', 'PO', 'Vendor', 'Item', 'Qty', 'Reason', 'Status'], () => { const r = []; DB.preturns.filter(x => inRep(x.date)).forEach(x => x.lines.forEach(l => r.push([x.no, x.date, x.poNo, nm('vendors', x.vendor), itl(l.item), l.qty, x.reason, x.status]))); return r; }, { num: [5] }),
  R('so-reg', 'Sales', 'Sales Order Register', 'Every order with ordered, dispatched, pending and returned quantity', ['Order no.', 'Date', 'Customer', 'Order qty', 'Dispatched', 'Pending', 'Returned', 'Value (₹)', 'Delivery', 'Status'], () => DB.sos.filter(s => inRep(s.date)).map(s => { const t = soStats(s); return [s.no, s.date, nm('customers', s.customer), t.ordered, t.dispatched, t.pending, t.returned, t.value, s.expected, s.status]; }), { num: [3, 4, 5, 6, 7], sum: [3, 4, 5, 6, 7] }),
  R('so-pend', 'Sales', 'Pending Dispatch', 'Open orders with quantity still to dispatch', ['Order no.', 'Customer', 'Item', 'Ordered', 'Dispatched', 'Pending', 'In stock', 'Delivery'], () => { const r = []; DB.sos.filter(soOpen).forEach(s => s.items.forEach(l => { if (pendQ(l, l.dispatched) > 0) r.push([s.no, nm('customers', s.customer), itl(l.item), l.qty, l.dispatched, pendQ(l, l.dispatched), onHand(l.item), l.exp]); })); return r; }, { date: false, num: [3, 4, 5, 6], sum: [3, 4, 5] }),
  R('so-cust', 'Sales', 'Customer-wise Sales', 'Ordered, dispatched, pending and returned per customer', ['Customer', 'Orders', 'Order qty', 'Dispatched', 'Pending', 'Returned', 'Value (₹)'], () => DB.customers.map(c => { const a = DB.sos.filter(s => s.customer === c.id && inRep(s.date) && s.status !== 'Cancelled').map(soStats); return [c.name, a.length, r3(a.reduce((s, x) => s + x.ordered, 0)), r3(a.reduce((s, x) => s + x.dispatched, 0)), r3(a.reduce((s, x) => s + x.pending, 0)), r3(a.reduce((s, x) => s + x.returned, 0)), r2(a.reduce((s, x) => s + x.value, 0))]; }).filter(r => r[1]), { num: [1, 2, 3, 4, 5, 6], sum: [1, 2, 3, 4, 5, 6] }),
  R('dsp-reg', 'Sales', 'Dispatch Register', 'Item-wise dispatches with vehicle', ['Dispatch', 'Date', 'Order', 'Customer', 'Item', 'Qty', 'Vehicle', 'Transporter', 'Status'], () => { const r = []; DB.dispatches.filter(x => inRep(x.date)).forEach(x => x.lines.forEach(l => r.push([x.no, x.date, x.soNo, nm('customers', x.customer), itl(l.item), l.qty, x.vehicle, x.transporter, x.status]))); return r; }, { num: [5] }),
  R('srn-reg', 'Sales', 'Sales Return Register', 'Goods returned by customers', ['Return', 'Date', 'Order', 'Customer', 'Item', 'Qty', 'Reason', 'Status'], () => { const r = []; DB.sreturns.filter(x => inRep(x.date)).forEach(x => x.lines.forEach(l => r.push([x.no, x.date, x.soNo, nm('customers', x.customer), itl(l.item), l.qty, x.reason, x.status]))); return r; }, { num: [5] }),
  R('prod-daily', 'Production', 'Daily Production Report', 'Shift-wise production entries', ['Date', 'Entry', 'Shift', 'Product', 'Planned', 'Produced', 'Rejected', 'Good', 'Efficiency %', 'Operator', 'Status'], () => DB.dentries.filter(e => inRep(e.date)).map(e => [e.date, e.no, nm('shifts', e.shift), itl(e.item), e.planned, e.produced, e.rejected, e.good, e.planned ? pct(e.produced, e.planned) : '', e.operator, e.status]), { num: [4, 5, 6, 7, 8], sum: [4, 5, 6, 7] }),
  R('prod-prod', 'Production', 'Product-wise Production', 'Produced, good and rejected per product', ['Product', 'Produced', 'Good', 'Rejected', 'Rejection %'], () => DB.items.filter(i => i.type === 'Finished Good').map(i => { const e = DB.dentries.filter(x => x.status === 'Posted' && x.item === i.id && inRep(x.date)), p = e.reduce((s, x) => s + x.produced, 0), rj = e.reduce((s, x) => s + x.rejected, 0); return [itl(i.id), p, r3(p - rj), rj, pct(rj, p)]; }).filter(r => r[1]), { num: [1, 2, 3, 4], sum: [1, 2, 3] }),
  R('prod-cons', 'Production', 'Material Consumption', 'Material used in production', ['Material', 'Unit', 'Used quantity', 'Value (₹)'], () => { const m = {}; DB.dentries.filter(e => e.status === 'Posted' && inRep(e.date)).forEach(e => e.consume.forEach(c => { m[c.item] = (m[c.item] || 0) + c.qty; })); return Object.keys(m).map(k => [itl(k), unitOf(k), r3(m[k]), r2(m[k] * N(byId('items', k).cost))]); }, { num: [2, 3], sum: [3] }),
  R('stk-sum', 'Inventory', 'Stock Summary', 'Opening stock, sales, purchases and current value', ['Code', 'Item', 'Category', 'Unit', 'Opening stock', 'Sales', 'Purchase', 'Reorder level', 'Max level', 'Current qty', 'Current qty value (₹)', 'Status'], () => DB.items.map(i => [i.code, i.name, i.type, nm('units', i.unit), openingStockQty(i.id), salesQty(i.id), purchaseQty(i.id), i.min, i.maxLevel || 0, onHand(i.id), r2(onHand(i.id) * i.cost), stockStatus(i)]), { date: false, num: [4, 5, 6, 7, 8, 9, 10], sum: [5, 6, 9, 10] }),
  R('stk-led', 'Inventory', 'Stock Ledger', 'Every stock movement', ['Txn ID', 'Date', 'Source', 'Type', 'Item', 'Warehouse', 'IN', 'OUT', 'Balance', 'Reference'], () => DB.txns.filter(t => inRep(t.date)).map(t => [t.id, t.date, t.source, t.type, itl(t.item), nm('warehouses', t.wh), t.qtyIn || '', t.qtyOut || '', t.balance, t.refNo]), { num: [6, 7, 8], sum: [6, 7] }),
  R('stk-move', 'Inventory', 'Item Movement', 'Opening, IN, OUT and closing per item', ['Code', 'Item', 'Opening', 'IN', 'OUT', 'Closing'], () => DB.items.map(i => { const t = DB.txns.filter(x => x.item === i.id), op = t.filter(x => x.date < REP.from).reduce((s, x) => s + x.qtyIn - x.qtyOut, 0), w = t.filter(x => inRep(x.date)), a = w.reduce((s, x) => s + x.qtyIn, 0), o = w.reduce((s, x) => s + x.qtyOut, 0); return [i.code, i.name, r3(op), r3(a), r3(o), r3(op + a - o)]; }).filter(r => r[2] || r[3] || r[4]), { num: [2, 3, 4, 5], sum: [3, 4] }),
  R('stk-wh', 'Inventory', 'Warehouse-wise Stock', 'Quantity and value in every warehouse', ['Warehouse', 'Code', 'Item', 'Quantity', 'Unit', 'Value (₹)'], () => { const r = []; DB.warehouses.forEach(w => DB.items.forEach(i => { const q = bal(i.id, w.id); if (q) r.push([w.name, i.code, i.name, q, nm('units', i.unit), r2(q * i.cost)]); })); return r; }, { date: false, num: [3, 5], sum: [5] }),
  R('stk-low', 'Inventory', 'Low Stock Report', 'Items below minimum level', ['Code', 'Item', 'On hand', 'Minimum', 'Shortfall', 'Unit'], () => lowItems().map(i => [i.code, i.name, onHand(i.id), i.min, r3(i.min - onHand(i.id)), nm('units', i.unit)]), { date: false, num: [2, 3, 4] }),
  R('cash-book', 'Petty Cash', 'Cash Book (running balance)', 'All entries with running balance', ['Date', 'Entry', 'Account', 'Particulars', 'Received (₹)', 'Expense (₹)', 'Balance (₹)', 'Status'], () => cashStatement().filter(e => inRep(e.date) && e.status === 'Posted').map(e => [e.date, e.no, accName(e.account), e.kind === 'Received' ? 'From ' + e.party : nm('expenseCategories', e.category) + ' · ' + e.party, e.inAmt || '', e.outAmt || '', e.rbAll, e.status]), { num: [4, 5, 6], sum: [4, 5] }),
  R('cash-exp', 'Petty Cash', 'Expense Register', 'All expenses', ['Entry', 'Date', 'Account', 'Category', 'Paid to', 'Amount (₹)', 'Mode', 'Status'], () => DB.cashEntries.filter(e => e.kind === 'Expense' && inRep(e.date)).map(e => [e.no, e.date, accName(e.account), nm('expenseCategories', e.category), e.party, e.amount, nm('paymentModes', e.mode), e.status]), { num: [5], sum: [5] }),
  R('cash-cat', 'Petty Cash', 'Category-wise Expense', 'Posted expenses per category', ['Category', 'Entries', 'Amount (₹)'], () => DB.expenseCategories.map(c => { const e = DB.cashEntries.filter(x => x.kind === 'Expense' && x.status === 'Posted' && x.category === c.id && inRep(x.date)); return [c.name, e.length, r2(e.reduce((s, x) => s + x.amount, 0))]; }).filter(r => r[1]), { num: [1, 2], sum: [1, 2] }),
  R('mc-reg', 'Maintenance', 'Machine Register', 'All machines with status and lifetime cost', ['Machine ID', 'Name', 'Type', 'Brand / model', 'Department', 'Location', 'Warranty till', 'Status', 'Repair cost (₹)'], () => DB.machines.map(m => [m.code, m.name, nm('machineTypes', m.type), (m.brand + ' ' + m.model).trim(), nm('departments', m.dept), m.location, m.warranty, m.status, machineCost(m.id)]), { date: false, num: [8], sum: [8] }),
  R('mc-rep', 'Maintenance', 'Repair Register', 'All repair and service entries', ['Job', 'Date', 'Machine', 'Type', 'Problem', 'Technician', 'Downtime h', 'Cost (₹)', 'Status'], () => DB.jobs.filter(j => inRep(j.date)).map(j => [j.no, j.date, nm('machines', j.machine), nm('maintTypes', j.type), j.problem, j.technician, j.downtime, jobCost(j), j.status]), { num: [6, 7], sum: [6, 7] }),
  R('mc-cost', 'Maintenance', 'Maintenance Cost', 'Completed repair cost per machine', ['Machine', 'Repairs', 'Downtime h', 'Total cost (₹)'], () => DB.machines.map(m => { const j = DB.jobs.filter(x => x.machine === m.id && x.status === 'Completed' && inRep(x.endDate || x.date)); return [m.name, j.length, r3(j.reduce((s, x) => s + N(x.downtime), 0)), r2(j.reduce((s, x) => s + jobCost(x), 0))]; }).filter(r => r[1]), { num: [1, 2, 3], sum: [1, 2, 3] })
];
const REP_GROUPS = ['Purchase', 'Sales', 'Production', 'Inventory', 'Petty Cash', 'Maintenance'];
function reportsSection() {
  if (!can('reports', 'view')) return '';
  const cur = REPORTS.find(r => r.id === REP.cur) || REPORTS[0], canX = can('reports', 'export'), list = REPORTS.filter(r => r.group === cur.group);
  REP.cur = cur.id; REP.group = cur.group;
  const rows = cur.rows().map((r, i) => ({ id: String(i), c: r }));
  return '<div class="sec" id="repsec">Reports</div><div class="card repcard"><div class="tabs" role="tablist" style="margin:0;padding:0 8px">' + REP_GROUPS.map(g => '<button role="tab" class="' + (g === cur.group ? 'on' : '') + '" data-act="repGroup" data-a="' + g + '">' + g + '<span class="n" style="background:var(--neu)">' + REPORTS.filter(r => r.group === g).length + '</span></button>').join('') + '</div>' +
    '<div class="pills">' + list.map(r => '<button class="pill ' + (r.id === cur.id ? 'on' : '') + '" data-act="repOpen" data-a="' + r.id + '">' + esc(r.name) + '</button>').join('') + '</div>' +
    '<div class="rephead"><div><h3 style="margin:0">' + esc(cur.name) + '</h3><p class="muted small" style="margin:2px 0 0">' + esc(cur.desc) + (cur.date ? ' · Period ' + fmtDate(DF.from) + ' to ' + fmtDate(DF.to) + ' (change it in the period bar above)' : ' · Current position, not date-based') + ' · ' + rows.length + ' row(s)</p></div>' + (canX ? '<div class="actions">' + btn('repExp', 'xlsx', ic('download') + ' Excel', 'pri sm') + btn('repExp', 'pdf', ic('download') + ' PDF', 'sm') + btn('repExp', 'csv', 'CSV', 'sm') + '</div>' : '') + '</div></div>' +
    tableHTML('rep_' + cur.id, { cols: cur.cols.map((h, i) => ({ label: h, r: cur.num.indexOf(i) >= 0, sort: r => { const v = r.c[i]; return typeof v === 'number' ? v : String(v == null ? '' : v); }, fmt: r => { const v = r.c[i]; return typeof v === 'number' ? (/₹/.test(h) ? inr(v) : qty(v)) : (/^\d{4}-\d{2}-\d{2}$/.test(v) ? fmtDate(v) : esc(v)); }, txt: r => r.c[i] })), rows: () => rows, search: r => r.c.join(' '), pageSize: 10, foot: cur.sum.length ? all => '<tr>' + cur.cols.map((h, i) => '<td class="' + (cur.num.indexOf(i) >= 0 ? 'r' : '') + '">' + (i === 0 ? 'Total' : cur.sum.indexOf(i) >= 0 ? (/₹/.test(h) ? inr(all.reduce((s, r) => s + N(r.c[i]), 0)) : qty(all.reduce((s, r) => s + N(r.c[i]), 0))) : '') + '</td>').join('') + '</tr>' : null, emptyTitle: 'No rows for this period', empty: 'Try a wider period in the bar above.' });
}
const keepRep = () => { render(); setTimeout(() => { const e = $('#repsec'); if (e && e.scrollIntoView) e.scrollIntoView({ block: 'start' }); }, 0); };
ACT.repGroup = g => { REP.group = g; REP.cur = (REPORTS.find(r => r.group === g) || {}).id; keepRep(); };
ACT.repOpen = id => { REP.cur = id; keepRep(); };
ACT.repExp = kind => { const cur = REPORTS.find(r => r.id === REP.cur); need('reports', 'export'); exportData(cur.name, cur.cols, cur.rows().map(r => r.map(v => v == null ? '' : v)), kind, cur.date ? fmtDate(DF.from) + ' to ' + fmtDate(DF.to) : ''); };

/* ---------- settings ---------- */
const PM = { mode: 'role', role: 'Management', user: '' };
PAGES['/settings'] = () => {
  const tab = tabCur('set', 'co'), S = DB.settings; let body;
  if (tab === 'users') body = pageUsers();
  else if (tab === 'roles') body = pagePerms();
  else if (tab === 'audit') body = tableHTML('audit', { cols: [{ label: 'Time (IST)', k: 'ts', fmt: r => fmtTs(r.ts), txt: r => r.ts }, { label: 'User', k: 'user' }, { label: 'Role', k: 'role' }, { label: 'Action', k: 'action', fmt: r => badge(r.action) }, { label: 'Module', k: 'module' }, { label: 'Reference', k: 'ref', fmt: r => '<span class="mono">' + esc(r.ref) + '</span>' }, { label: 'Detail', k: 'detail' }], rows: () => DB.logs, search: r => r.user + r.action + r.module + r.ref + r.detail, filters: [{ k: 'm', label: 'Module', opts: () => [...new Set(DB.logs.map(l => l.module))], get: r => r.module }, { k: 'u', label: 'User', opts: () => [...new Set(DB.logs.map(l => l.user))], get: r => r.user }], export: 'Audit Log', mod: 'settings', pageSize: 15 });
  else if (tab === 'data') body = '<div class="grid g2"><div class="card"><div class="ch"><h3>Backup and restore</h3></div><div class="cb"><p class="muted" style="margin-top:0">All data is saved in this browser. Download a backup regularly. Restore it on another device or after clearing browser data.</p><div class="actions">' + btn('bkExport', null, ic('download') + ' Download backup', 'pri') + '<label class="btn">Restore backup<input id="bkFile" type="file" accept=".json,application/json" hidden></label></div><p class="small muted">About ' + Math.round(JSON.stringify(DB).length / 1024) + ' KB · ' + DB.txns.length + ' ledger entries · ' + DB.logs.length + ' audit entries.</p></div></div><div class="card"><div class="ch"><h3>Reset</h3></div><div class="cb"><p class="muted" style="margin-top:0">Reload the sample company data, or clear all transactions to start live.</p><div class="actions">' + btn('bkDemo', null, 'Reload demo data') + btn('bkClear', null, 'Clear all transactions', 'danger') + '</div></div></div></div>';
  else body = '<div class="card"><div class="ch"><h3>Company</h3>' + (can('settings', 'edit') ? btn('coEdit', null, 'Edit', 'sm') : '') + '</div><div class="cb">' + kv([['Company name', S.company], ['Address', S.address], ['GSTIN', S.gst], ['Phone', S.phone], ['Email', S.email], ['PO terms and conditions', S.poTerms], ['Sales order terms and conditions', S.soTerms], ['Time zone', 'Asia/Kolkata (IST)'], ['Currency', 'INR (₹)']]) + '</div></div><div class="sec">Business rules</div><div class="card"><div class="cb">' + kv([['Negative stock', S.allowNegativeStock ? 'Allowed' : 'Blocked'], ['Negative cash balance', S.allowNegativeCash ? 'Allowed' : 'Blocked'], ['Over-receipt tolerance', S.receiptTolerance + '%']]) + '</div></div>';
  return pageHead('Settings', 'Company, users, roles and page-wise permissions, audit trail and data tools.', '', 'System') + tabsHTML('set', [['co', 'Company and rules'], ['users', 'Users'], ['roles', 'Roles and permissions'], ['audit', 'Audit log'], ['data', 'Data']], 'co') + body;
};
ACT.coEdit = () => { need('settings', 'edit'); openForm({ title: 'Company and rules', values: DB.settings, fields: [{ n: 'company', l: 'Company name', t: 'text', req: true }, { n: 'address', l: 'Address', t: 'text' }, { n: 'gst', l: 'GSTIN', t: 'text' }, { n: 'phone', l: 'Phone', t: 'text' }, { n: 'email', l: 'Email', t: 'text' }, { n: 'poTerms', l: 'Default terms and conditions for purchase orders', t: 'textarea', full: true }, { n: 'soTerms', l: 'Default terms and conditions for sales orders', t: 'textarea', full: true }, { n: 'h', l: 'Business rules', t: 'head' }, { n: 'allowNegativeStock', l: '', t: 'checkbox', cb: 'Allow negative stock' }, { n: 'allowNegativeCash', l: '', t: 'checkbox', cb: 'Allow negative cash balances' }, { n: 'receiptTolerance', l: 'Over-receipt tolerance %', t: 'number', min: 0, max: 100 }], onSubmit: v => { run(() => tx(() => { ['company', 'address', 'gst', 'phone', 'email'].forEach(k => DB.settings[k] = String(v[k] || '').trim()); DB.settings.poTerms = String(v.poTerms || '').trim(); DB.settings.soTerms = String(v.soTerms || '').trim(); ['allowNegativeStock', 'allowNegativeCash'].forEach(k => DB.settings[k] = !!v[k]); DB.settings.receiptTolerance = N(v.receiptTolerance); log('Updated', 'Settings', 'Business rules', ''); }), 'Settings saved'); } }); };
ACT.bkExport = () => saveFile('SAI_ERP_backup_' + today() + '.json', JSON.stringify(DB), 'application/json');
AFTER['/settings'] = () => { const f = $('#bkFile'); if (f) f.addEventListener('change', e => { const file = e.target.files[0]; if (!file) return; const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if (!d || d.v !== 2 || !d.txns) throw new Error('This file is not a SAI ERP backup'); confirmBox({ title: 'Restore backup?', msg: 'This replaces ALL current data with the backup (' + d.txns.length + ' ledger entries), including users.', ok: 'Restore', danger: true, onOk: () => { need('settings', 'edit'); DB = d; const b = blankDB(); Object.keys(b).forEach(k => { if (DB[k] === undefined) DB[k] = b[k]; }); ctx.user = DB.users.find(x => x.id === ctx.user.id) || DB.users[0]; save(); refreshNav(); toast('Backup restored'); render(); } }); } catch (err) { toast(err.message, 'err'); } }; r.readAsText(file); }); };
ACT.bkDemo = () => confirmBox({ title: 'Reload demo data?', msg: 'All current data is replaced with fresh sample data. You will be signed out.', ok: 'Reload demo', danger: true, onOk: () => { need('settings', 'edit'); seedDemo(); ctx.user = null; try { localStorage.removeItem(SESS_KEY); } catch (e) { } $('#root').innerHTML = ''; render(); } });
ACT.bkClear = () => confirmBox({ title: 'Clear all transactions?', html: 'Purchase orders, sales orders, receipts, dispatches, production, ledger, stock, cash entries, repairs and the audit log are deleted. Masters (items, vendors, customers, lists), users and permissions are kept. <b>This cannot be undone</b>, so download a backup first.', ok: 'Clear transactions', danger: true, input: 'Type CLEAR to confirm', inputReq: true, onOk: v => { if (v !== 'CLEAR') throw new Error('Type CLEAR exactly to confirm'); need('settings', 'delete'); tx(() => { ['pos', 'receipts', 'preturns', 'sos', 'dispatches', 'sreturns', 'dentries', 'txns', 'manual', 'cashEntries', 'jobs', 'notifs', 'logs'].forEach(c => DB[c] = []); DB.balances = {}; DB.keys = {}; DB.seq = {}; DB.machines.forEach(m => { if (m.status !== 'Retired') m.status = 'Running'; }); log('Cleared', 'System', '', 'All transactions cleared'); }); toast('Transactions cleared'); render(); } });

/* users */
/* page access matrix shown while creating or editing a user */
const PA_ACTS = [['view', 'View'], ['create', 'Add'], ['edit', 'Edit'], ['delete', 'Delete / Cancel'], ['export', 'Export']];
const paInit = (role, u) => { const base = u && u.custom && u.perms ? u.perms : rolePerms(role); const o = {}; MODS.forEach(m => o[m[0]] = (base[m[0]] || []).filter(a => a !== 'approve')); return o; };
function paHTML(v) {
  const pa = v.pa || {}, sa = v.role === 'Super Admin'; let grp = '', rows = '';
  MODS.forEach(m => {
    if (m[2] !== grp) { grp = m[2]; rows += '<tr class="grp"><td colspan="' + (PA_ACTS.length + 1) + '">' + esc(grp) + '</td></tr>'; }
    rows += '<tr><td>' + esc(m[1]) + '</td>' + PA_ACTS.map(a => '<td class="c"><input type="checkbox" data-pa="' + m[0] + '|' + a[0] + '"' + (sa || (pa[m[0]] || []).indexOf(a[0]) >= 0 ? ' checked' : '') + (sa ? ' disabled' : '') + ' aria-label="' + esc(m[1] + ' ' + a[1]) + '"></td>').join('') + '</tr>';
  });
  return '<div class="pa"><div class="pa-h"><div><b>Page access</b><div class="small muted">' + (sa ? 'Super Admin always has full access to every page.' : 'Choose what this user can open and do. It starts from the role and you can change any box.') + '</div></div>' + (sa ? '' : '<div class="pa-b"><button type="button" class="btn sm" data-act="paSet" data-a="role">Role default</button><button type="button" class="btn sm" data-act="paSet" data-a="view">View only</button><button type="button" class="btn sm" data-act="paSet" data-a="all">All</button><button type="button" class="btn sm" data-act="paSet" data-a="none">None</button></div>') + '</div><div class="tw"><table class="t perm"><thead><tr><th>Page</th>' + PA_ACTS.map(a => '<th class="c">' + a[1] + '</th>').join('') + '</tr></thead><tbody>' + rows + '</tbody></table></div></div>';
}
document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.pa; if (!k || !FS || !FS.values.pa) return; const p = k.split('|'), a = FS.values.pa[p[0]] = FS.values.pa[p[0]] || []; const i = a.indexOf(p[1]); if (e.target.checked && i < 0) { a.push(p[1]); if (p[1] !== 'view' && a.indexOf('view') < 0) { a.push('view'); const f = e.target.closest('tr').querySelector('[data-pa$="|view"]'); if (f) f.checked = true; } } if (!e.target.checked && i >= 0) { a.splice(i, 1); if (p[1] === 'view') { a.length = 0; $$('[data-pa^="' + p[0] + '|"]', e.target.closest('tr')).forEach(b => b.checked = false); } } });
ACT.paSet = k => { if (!FS) return; const form = $$('.ov form').pop(); collectForm(form); const pa = {}; MODS.forEach(m => pa[m[0]] = k === 'all' ? PA_ACTS.map(a => a[0]) : k === 'view' ? ['view'] : k === 'none' ? [] : (rolePerms(FS.values.role)[m[0]] || []).filter(a => a !== 'approve')); FS.values.pa = pa; renderFormBody(form); };
function userForm(id) {
  need('settings', id ? 'edit' : 'create'); const u = id ? byId('users', id) : null;
  openForm({ title: u ? 'Edit user' : 'New user', wide: true, note: 'Create the login and set page access in one step.', values: u ? { name: u.name, username: u.username, password: u.password, role: u.role, dept: u.dept, active: u.active, pa: paInit(u.role, u) } : { active: true, role: 'Operator', pa: paInit('Operator') },
    fields: [{ n: 'name', l: 'Full name', t: 'text', req: true }, { n: 'username', l: 'Username', t: 'text', req: true }, { n: 'password', l: 'Password (min 6 characters)', t: 'text', req: true }, { n: 'role', l: 'Role', t: 'select', req: true, noblank: true, opts: optRoles, onChange: v => { v.pa = paInit(v.role); } }, { n: 'dept', l: 'Department', t: 'select', opts: () => optM('departments').map(o => ({ v: o.l, l: o.l })) }, { n: 'active', l: '', t: 'checkbox', cb: 'Active (can sign in)' }, { n: 'pah', l: '', t: 'html', html: paHTML }],
    onSubmit: v => { run(() => tx(() => {
      const un = String(v.username).trim().toLowerCase(); if (!/^[a-z0-9._-]+$/.test(un)) throw new Error('Username can use letters, digits, dot, dash and underscore only'); if (String(v.password).length < 6) throw new Error('Password must be at least 6 characters');
      if (DB.users.some(x => x.username === un && x.id !== id)) throw new Error('This username is already taken');
      if (id === ctx.user.id && (!v.active || v.role !== ctx.user.role)) throw new Error('You cannot deactivate or change the role of your own account');
      const others = DB.users.filter(x => x.role === 'Super Admin' && x.active && x.id !== id).length; if (!(v.role === 'Super Admin' && v.active) && others === 0) throw new Error('At least one active Super Admin is required');
      let r = id ? byId('users', id) : null; if (!r) { r = { id: uid(), custom: false, perms: null }; DB.users.push(r); }
      Object.assign(r, { name: String(v.name).trim(), username: un, password: v.password, role: v.role, dept: v.dept || '', active: !!v.active });
      if (v.role === 'Super Admin') { r.custom = false; r.perms = null; }
      else { const base = rolePerms(v.role), pa = {}, same = MODS.every(m => { const a = (v.pa[m[0]] || []).slice().sort().join(), b = (base[m[0]] || []).filter(x => x !== 'approve').sort().join(); return a === b; }); MODS.forEach(m => pa[m[0]] = (v.pa[m[0]] || []).slice()); r.custom = !same; r.perms = same ? null : pa; }
      log(id ? 'Updated' : 'Created', 'Users', un, v.role + (r.custom ? ' · custom page access' : '')); if (id === ctx.user.id) ctx.user = r;
    }), 'User saved'); } });
}
ACT.userNew = () => userForm(); ACT.userEdit = id => userForm(id);
ACT.userDel = id => { const u = byId('users', id); confirmBox({ title: 'Delete user ' + u.name + '?', msg: 'The user can no longer sign in. Past records keep their name.', ok: 'Delete user', danger: true, onOk: () => { tx(() => { need('settings', 'delete'); if (id === ctx.user.id) throw new Error('You cannot delete your own account'); if (u.role === 'Super Admin' && DB.users.filter(x => x.role === 'Super Admin' && x.active && x.id !== id).length === 0) throw new Error('At least one active Super Admin is required'); DB.users = DB.users.filter(x => x.id !== id); log('Deleted', 'Users', u.username, ''); }); toast('User deleted'); render(); } }); };
function pageUsers() {
  return '<div style="display:flex;justify-content:flex-end;margin-bottom:10px">' + (can('settings', 'create') ? btn('userNew', null, ic('plus') + ' New user', 'pri') : '') + '</div>' + tableHTML('users', { cols: [{ label: 'Action', act: true, nosort: true, fmt: r => (can('settings', 'edit') ? abtn('userEdit', r.id, 'Edit') + ' ' + abtn('permUser', r.id, 'Access') : '') + (can('settings', 'delete') && r.id !== ctx.user.id ? ' ' + abtn('userDel', r.id, 'Delete', 'danger') : '') }, { label: 'Name', k: 'name', fmt: r => '<b>' + esc(r.name) + '</b>' }, { label: 'Username', k: 'username', fmt: r => '<span class="mono">' + esc(r.username) + '</span>' }, { label: 'Role', k: 'role', fmt: r => badge(r.role).replace('b-neu', 'b-info') }, { label: 'Access', sort: r => r.custom ? 1 : 0, fmt: r => r.custom ? '<span class="badge b-warn">Custom</span>' : '<span class="muted small">Follows role</span>', txt: r => r.custom ? 'Custom' : 'Role' }, { label: 'Department', k: 'dept' }, { label: 'Status', sort: r => r.active ? 0 : 1, fmt: r => badge(r.active ? 'Active' : 'Inactive'), txt: r => r.active ? 'Active' : 'Inactive' }], rows: () => DB.users, search: r => r.name + r.username + r.role, export: 'Users', mod: 'settings' });
}
ACT.permUser = id => { PM.mode = 'user'; PM.user = id; TABST.set = 'roles'; render(); };

/* roles and page-wise permissions: View, Add, Edit, Delete/Cancel, Approve, Export */
function pagePerms() {
  const byUser = PM.mode === 'user', usr = byUser ? (byId('users', PM.user) || DB.users[0]) : null; if (byUser) PM.user = usr.id;
  const role = byUser ? usr.role : PM.role, locked = role === 'Super Admin', custom = byUser && usr.custom && usr.perms, perms = custom ? usr.perms : rolePerms(role), ro = locked || (byUser && !custom);
  const picker = '<div class="card" style="padding:10px 14px;margin-bottom:12px"><div class="tbar" style="padding:0"><label class="small muted">Set access for <select data-pm="mode"><option value="role"' + (!byUser ? ' selected' : '') + '>A role (everyone with it)</option><option value="user"' + (byUser ? ' selected' : '') + '>One user</option></select></label>' +
    (byUser ? '<label class="small muted">User <select data-pm="user">' + DB.users.map(u => '<option value="' + u.id + '"' + (u.id === usr.id ? ' selected' : '') + '>' + esc(u.name + ' (' + u.role + ')') + '</option>').join('') + '</select></label>' : '<label class="small muted">Role <select data-pm="role">' + DB.roles.map(r => '<option' + (r === role ? ' selected' : '') + '>' + esc(r) + '</option>').join('') + '</select></label>') + '<span style="flex:1"></span>' +
    (!byUser && can('settings', 'create') ? btn('roleNew', null, ic('plus') + ' New role', 'sm') : '') + (!byUser && can('settings', 'delete') && BASE_ROLES.indexOf(role) < 0 ? btn('roleDel', role, 'Delete role', 'sm danger') : '') + (byUser && !locked && can('settings', 'edit') ? (custom ? btn('permReset', null, 'Use role access again', 'sm') : btn('permCustom', null, 'Give custom access', 'sm pri')) : '') + '</div>' +
    '<p class="small muted" style="margin:8px 0 0">' + (locked ? 'Super Admin always has full access and cannot be changed.' : byUser ? (custom ? '<b>' + esc(usr.name) + '</b> has custom access that overrides the <b>' + esc(role) + '</b> role.' : '<b>' + esc(usr.name) + '</b> follows the <b>' + esc(role) + '</b> role. Press "Give custom access" to set different permissions for this user only.') : 'Changes apply at once to all ' + DB.users.filter(u => u.role === role && !u.custom).length + ' user(s) with this role who follow it.') + '</p></div>';
  let rows = '', grp = '';
  MODS.forEach(m => { if (m[2] !== grp) { grp = m[2]; rows += '<tr class="grp"><td colspan="' + (ACTIONS.length + 2) + '">' + esc(grp) + '</td></tr>'; } const has = a => locked || ((perms[m[0]] || []).indexOf(a) >= 0); rows += '<tr><td><b>' + esc(m[1]) + '</b></td>' + ACTIONS.map(a => '<td class="center"><input type="checkbox" aria-label="' + esc(m[1] + ' ' + a[1]) + '" data-perm="' + m[0] + '|' + a[0] + '"' + (has(a[0]) ? ' checked' : '') + (ro ? ' disabled' : '') + '></td>').join('') + '<td class="center"><button class="btn sm" data-act="permRow" data-a="' + m[0] + '"' + (ro ? ' disabled' : '') + '>All / none</button></td></tr>'; });
  return picker + '<div class="card"><div class="tw"><table class="t perm" style="min-width:640px"><thead><tr><th>Page</th>' + ACTIONS.map(a => '<th class="center">' + a[1] + '</th>').join('') + '<th class="center">Quick</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
}
function permTarget() { const byUser = PM.mode === 'user', usr = byUser ? byId('users', PM.user) : null; return byUser ? (usr.custom && usr.perms ? usr.perms : null) : rolePerms(PM.role); }
document.addEventListener('change', e => {
  const t = e.target; if (!t.dataset) return;
  if (t.dataset.pm) { PM[t.dataset.pm] = t.value; if (t.dataset.pm === 'mode' && t.value === 'user' && !PM.user) PM.user = DB.users[0].id; render(); return; }
  if (t.dataset.perm) {
    try { need('settings', 'edit'); const p = permTarget(); if (!p) throw new Error('Give this user custom access first'); const [m, a] = t.dataset.perm.split('|'), arr = p[m] || (p[m] = []), i = arr.indexOf(a);
      if (t.checked && i < 0) arr.push(a); if (!t.checked && i >= 0) arr.splice(i, 1);
      const row = t.closest('tr'); if (t.checked && a !== 'view' && arr.indexOf('view') < 0) { arr.push('view'); row.querySelector('[data-perm$="|view"]').checked = true; } if (!t.checked && a === 'view') { arr.length = 0; $$('[data-perm]', row).forEach(c => c.checked = false); }
      log('Permission changed', 'Settings', PM.mode === 'user' ? byId('users', PM.user).username : PM.role, m + ': ' + (arr.join(', ') || 'none')); ctx.user = byId('users', ctx.user.id); save(); refreshNav(); toast('Permission updated');
    } catch (err) { t.checked = !t.checked; toast(err.message, 'err'); }
  }
});
ACT.permRow = m => { const row = $('[data-perm^="' + m + '|"]').closest('tr'), boxes = $$('[data-perm]', row), all = boxes.every(b => b.checked); try { need('settings', 'edit'); const p = permTarget(); if (!p) throw new Error('Give this user custom access first'); p[m] = all ? [] : ACTIONS.map(a => a[0]); log('Permission changed', 'Settings', PM.mode === 'user' ? byId('users', PM.user).username : PM.role, m + ': ' + (all ? 'none' : 'all')); ctx.user = byId('users', ctx.user.id); save(); refreshNav(); render(); } catch (err) { toast(err.message, 'err'); } };
ACT.permCustom = () => run(() => tx(() => { need('settings', 'edit'); const u = byId('users', PM.user); u.perms = JSON.parse(JSON.stringify(rolePerms(u.role))); u.custom = true; log('Custom access on', 'Settings', u.username, ''); ctx.user = byId('users', ctx.user.id); refreshNav(); }), 'Custom access enabled. Edit the checkboxes below.');
ACT.permReset = () => run(() => tx(() => { need('settings', 'edit'); const u = byId('users', PM.user); u.perms = null; u.custom = false; log('Custom access off', 'Settings', u.username, ''); ctx.user = byId('users', ctx.user.id); refreshNav(); }), 'User now follows the role');
ACT.roleNew = () => { need('settings', 'create'); openForm({ title: 'New role', fields: [{ n: 'name', l: 'Role name', t: 'text', req: true }, { n: 'copy', l: 'Copy permissions from', t: 'select', noblank: true, opts: optRoles }], values: { copy: 'Operator' }, onSubmit: v => { run(() => tx(() => { const n = String(v.name).trim(); if (DB.roles.some(r => r.toLowerCase() === n.toLowerCase())) throw new Error('This role already exists'); DB.roles.push(n); DB.perms[n] = JSON.parse(JSON.stringify(rolePerms(v.copy))); PM.role = n; log('Created', 'Roles', n, 'Copied from ' + v.copy); }), 'Role created. Now tick the pages it can use.'); } }); };
ACT.roleDel = r => confirmBox({ title: 'Delete role ' + r + '?', msg: 'Only roles with no users can be deleted.', ok: 'Delete role', danger: true, onOk: () => { tx(() => { need('settings', 'delete'); if (DB.users.some(u => u.role === r)) throw new Error('Users still have this role. Move them to another role first.'); DB.roles = DB.roles.filter(x => x !== r); delete DB.perms[r]; PM.role = 'Management'; log('Deleted', 'Roles', r, ''); }); toast('Role deleted'); render(); } });

/* --- io.js --- */
/* ===================== Excel / CSV import (templates, preview, row-wise results) ===================== */
const IMP = { key: '', rows: null, file: '' };
const impN = s => String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ' ');
const impFind = (col, name) => { const n = impN(name); if (!n) return ''; const x = DB[col].find(r => impN(r.name) === n || impN(r.code) === n); return x ? x.id : ''; };
function impDate(v) {
  if (v === '' || v == null) return '';
  if (typeof v === 'number' && v > 20000 && v < 80000) return new Date(Math.round((v - 25569) * 864e5) + 36e5).toISOString().slice(0, 10);
  const s = String(v).trim(); let m;
  if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s))) return m[1] + '-' + m[2].padStart(2, '0') + '-' + m[3].padStart(2, '0');
  if ((m = /^(\d{1,2})[-\/. ]([A-Za-z]{3}|\d{1,2})[-\/. ](\d{4})$/.exec(s))) { let mo = m[2]; if (isNaN(+mo)) mo = String('janfebmaraprmayjunjulaugsepoctnovdec'.indexOf(mo.toLowerCase()) / 3 + 1); return m[3] + '-' + String(+mo).padStart(2, '0') + '-' + m[1].padStart(2, '0'); }
  throw new Error('Date "' + s + '" is not valid. Use dd-mm-yyyy or yyyy-mm-dd');
}
const impNum = v => { if (v === '' || v == null) return ''; const n = Number(String(v).replace(/,/g, '')); if (!isFinite(n)) throw new Error('"' + v + '" is not a number'); return n; };

/* ---- importer definitions ---- */
function masterImporter(key) {
  const d = MDEF[key], fs = d.fields().filter(f => ['text', 'number', 'date', 'select', 'textarea'].indexOf(f.t) >= 0 && !f.showIf);
  const cols = fs.map(f => ({ h: f.l, f: f, req: !!f.req })).concat([{ h: 'Active (Yes/No)', act: true }]);
  const first = DB[d.col][0];
  return {
    title: d.label, cols, sample: first ? cols.map(c => c.act ? 'Yes' : impShow(c.f, first[c.f.n])) : null, note: 'One row per ' + (d.one || 'record') + '.',
    run: rows => rows.map((r, i) => () => {
      const v = { active: true };
      cols.forEach(c => {
        const raw = r[impN(c.h)];
        if (c.act) { if (impN(raw) === 'no' || impN(raw) === 'false' || impN(raw) === 'inactive') v.active = false; return; }
        const f = c.f; let x = raw == null ? '' : raw;
        if (f.t === 'number') x = impNum(x); else if (f.t === 'date') x = impDate(x);
        else if (f.t === 'select') { if (x === '') x = ''; else { const o = optList(f, v).find(o => impN(o.l) === impN(x) || impN(o.v) === impN(x)); if (!o) throw new Error(f.l + ': "' + x + '" is not in the list'); x = o.v; } }
        else x = String(x).trim();
        v[f.n] = x;
      });
      if (key === 'items' && v.taxPct === '') v.taxPct = 18;
      saveMaster(key, v, null); return d.one + ' ' + (v.name || v.code);
    })
  };
}
function impShow(f, val) { if (val == null) return ''; if (f.t === 'select') { const o = optList(f, {}).find(o => String(o.v) === String(val)); return o ? o.l : val; } return val; }
const grp = (rows, k) => { const o = {}, order = []; rows.forEach((r, i) => { const g = String(r[k] || '').trim() || ('row' + (i + 2)); if (!o[g]) { o[g] = []; order.push(g); } o[g].push(r); }); return order.map(g => ({ g, rows: o[g] })); };
const itemByCode = c => { const id = impFind('items', c); if (!id) throw new Error('Item "' + c + '" not found in Masters'); return byId('items', id); };
const IMPORTERS = {
  po: {
    title: 'Purchase orders', mod: 'po', note: 'Rows with the same PO ref become one purchase order (one row per item).',
    cols: [{ h: 'PO ref', req: true, ex: 'A1' }, { h: 'Vendor', req: true, ex: 'Bharat Steel Traders' }, { h: 'Warehouse', ex: 'Main Store' }, { h: 'Payment terms', ex: '30 days' }, { h: 'Remarks' }, { h: 'Item code', req: true, ex: 'RM-001' }, { h: 'Description' }, { h: 'Qty', req: true, ex: 50 }, { h: 'Rate', ex: 68 }, { h: 'Tax %', ex: 18 }, { h: 'Delivery date', ex: '25-12-2026' }],
    run: rows => grp(rows, impN('PO ref')).map(G => () => {
      const f = G.rows[0], ven = impFind('vendors', f[impN('Vendor')]); if (!ven) throw new Error('Vendor "' + f[impN('Vendor')] + '" not found in Masters');
      const wh = f[impN('Warehouse')] ? impFind('warehouses', f[impN('Warehouse')]) : (optWh()[0] || {}).v; if (!wh) throw new Error('Warehouse not found');
      const items = G.rows.map(r => { const it = itemByCode(r[impN('Item code')]); return { item: it.id, desc: r[impN('Description')], qty: impNum(r[impN('Qty')]), rate: impNum(r[impN('Rate')]) === '' ? it.cost : impNum(r[impN('Rate')]), taxPct: impNum(r[impN('Tax %')]) === '' ? (it.taxPct != null ? it.taxPct : 18) : impNum(r[impN('Tax %')]), exp: impDate(r[impN('Delivery date')]) }; });
      const p = savePO({ vendor: ven, wh, payTerms: impFind('paymentTerms', f[impN('Payment terms')]), remarks: f[impN('Remarks')], items }, null); return p.no;
    })
  },
  so: {
    title: 'Sales orders', mod: 'so', note: 'Rows with the same Order ref become one sales order (one row per item).',
    cols: [{ h: 'Order ref', req: true, ex: 'A1' }, { h: 'Customer', req: true, ex: 'Apex Electricals Pvt Ltd' }, { h: 'Customer PO no.', ex: 'CP-1021' }, { h: 'Payment terms', ex: '30 days' }, { h: 'Remarks' }, { h: 'Item code', req: true, ex: 'FG-001' }, { h: 'Qty', req: true, ex: 20 }, { h: 'Rate', ex: 1450 }, { h: 'Tax %', ex: 18 }, { h: 'Delivery date', ex: '30-12-2026' }],
    run: rows => grp(rows, impN('Order ref')).map(G => () => {
      const f = G.rows[0], cu = impFind('customers', f[impN('Customer')]); if (!cu) throw new Error('Customer "' + f[impN('Customer')] + '" not found in Masters');
      const items = G.rows.map(r => { const it = itemByCode(r[impN('Item code')]); return { item: it.id, qty: impNum(r[impN('Qty')]), rate: impNum(r[impN('Rate')]) === '' ? (it.price || it.cost) : impNum(r[impN('Rate')]), taxPct: impNum(r[impN('Tax %')]) === '' ? (it.taxPct != null ? it.taxPct : 18) : impNum(r[impN('Tax %')]), exp: impDate(r[impN('Delivery date')]) }; });
      const s = saveSO({ customer: cu, custPo: f[impN('Customer PO no.')], payTerms: impFind('paymentTerms', f[impN('Payment terms')]), remarks: f[impN('Remarks')], items }, null); return s.no;
    })
  },
  stock: {
    title: 'Stock (opening or adjustment)', mod: 'invtxn', note: 'Positive quantity adds stock, negative quantity reduces it. Leave Reason blank for Opening stock.',
    cols: [{ h: 'Item code', req: true, ex: 'RM-001' }, { h: 'Warehouse', req: true, ex: 'Main Store' }, { h: 'Quantity', req: true, ex: 100 }, { h: 'Reason', ex: 'Opening stock' }, { h: 'Date', ex: '01-04-2026' }],
    run: rows => grp(rows.map((r, i) => Object.assign({ _k: impN(r[impN('Warehouse')]) + '|' + impN(r[impN('Reason')]) + '|' + String(r[impN('Date')]) }, r)), '_k').map(G => () => {
      const f = G.rows[0], wh = impFind('warehouses', f[impN('Warehouse')]); if (!wh) throw new Error('Warehouse "' + f[impN('Warehouse')] + '" not found');
      const reason = impFind('stockReasons', f[impN('Reason')] || 'Opening stock') || (DB.stockReasons[0] || {}).id;
      const items = G.rows.map(r => { const it = itemByCode(r[impN('Item code')]), q = impNum(r[impN('Quantity')]); if (q === '' || q === 0) throw new Error('Quantity is required'); return { item: it.id, qty: Math.abs(q), dir: q < 0 ? 'Decrease' : 'Increase' }; });
      const m = saveManual('Adjustment', { date: impDate(f[impN('Date')]) || today(), wh, reason, remarks: 'Imported from Excel', items }); return m.no;
    })
  },
  cash: {
    title: 'Cash entries', mod: 'cashentry', note: 'Type is Received or Expense. Category is needed for expenses.',
    cols: [{ h: 'Date', req: true, ex: '15-12-2026' }, { h: 'Type', req: true, ex: 'Expense' }, { h: 'Account', req: true, ex: 'Petty Cash' }, { h: 'Category', ex: 'Transport' }, { h: 'Party', req: true, ex: 'Paid to / received from' }, { h: 'Amount', req: true, ex: 500 }, { h: 'Mode', req: true, ex: 'Cash' }, { h: 'Reference' }, { h: 'Remarks' }],
    run: rows => rows.map(r => () => {
      const kind = /^rec/i.test(String(r[impN('Type')])) ? 'Received' : /^exp/i.test(String(r[impN('Type')])) ? 'Expense' : ''; if (!kind) throw new Error('Type must be Received or Expense');
      const acc = impFind('cashAccounts', r[impN('Account')]); if (!acc) throw new Error('Account "' + r[impN('Account')] + '" not found');
      const mode = impFind('paymentModes', r[impN('Mode')]); if (!mode) throw new Error('Mode "' + r[impN('Mode')] + '" not found');
      const cat = r[impN('Category')] ? impFind('expenseCategories', r[impN('Category')]) : ''; if (kind === 'Expense' && !cat) throw new Error('Category "' + r[impN('Category')] + '" not found');
      const e = saveCashEntry(kind, { date: impDate(r[impN('Date')]), account: acc, category: cat, party: r[impN('Party')], amount: impNum(r[impN('Amount')]), mode, ref: r[impN('Reference')], remarks: r[impN('Remarks')] }); return e.no;
    })
  },
  prod: {
    title: 'Daily production entries', mod: 'production', note: 'Materials are consumed automatically from the product bill of material.',
    cols: [{ h: 'Date', req: true, ex: '15-12-2026' }, { h: 'Shift', req: true, ex: 'Day' }, { h: 'Product code', req: true, ex: 'FG-001' }, { h: 'Planned', ex: 100 }, { h: 'Produced', req: true, ex: 95 }, { h: 'Rejected', ex: 3 }, { h: 'Warehouse', req: true, ex: 'Finished Goods Store' }, { h: 'Department', ex: 'Production' }, { h: 'Operator' }, { h: 'Remarks' }],
    run: rows => rows.map(r => () => {
      const it = itemByCode(r[impN('Product code')]), sh = impFind('shifts', r[impN('Shift')]); if (!sh) throw new Error('Shift "' + r[impN('Shift')] + '" not found');
      const wh = impFind('warehouses', r[impN('Warehouse')]); if (!wh) throw new Error('Warehouse "' + r[impN('Warehouse')] + '" not found'); const pr = impNum(r[impN('Produced')]);
      const e = saveDailyEntry({ date: impDate(r[impN('Date')]), shift: sh, item: it.id, planned: impNum(r[impN('Planned')]) || 0, produced: pr, rejected: impNum(r[impN('Rejected')]) || 0, wh, dept: impFind('departments', r[impN('Department')]), operator: r[impN('Operator')], remarks: r[impN('Remarks')], consume: bomFor(it.id, pr) }); return e.no;
    })
  }
};
const impDef = key => key.indexOf('m:') === 0 ? masterImporter(key.slice(2)) : IMPORTERS[key];

/* ---- template + parse ---- */
function impTemplate(key) {
  const d = impDef(key); if (!window.XLSX) { toast('The Excel library did not load. Check your internet connection.', 'err'); return; }
  const wb = XLSX.utils.book_new(), head = d.cols.map(c => c.h), ex = d.sample || d.cols.map(c => c.ex == null ? '' : c.ex), ws = XLSX.utils.aoa_to_sheet([head, ex]);
  ws['!cols'] = head.map(h => ({ wch: Math.max(14, String(h).length + 4) })); XLSX.utils.book_append_sheet(wb, ws, 'Import');
  saveFile('Import_template_' + String(d.title).replace(/[^A-Za-z0-9]+/g, '_') + '.xlsx', new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })], { type: 'application/octet-stream' }));
}
function impParse(key, buf, name) {
  const d = impDef(key); if (!window.XLSX) throw new Error('The Excel library did not load. Check your internet connection.');
  const wb = XLSX.read(buf, { type: 'array' }), ws = wb.Sheets[wb.SheetNames[0]]; if (!ws) throw new Error('The file has no sheet');
  const grid = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '', raw: true }).filter(r => r.some(x => String(x).trim() !== ''));
  if (grid.length < 2) throw new Error('The file has a header row but no data rows');
  const hdr = grid[0].map(impN), miss = d.cols.filter(c => c.req && hdr.indexOf(impN(c.h)) < 0).map(c => c.h);
  if (miss.length) throw new Error('Missing column(s): ' + miss.join(', ') + '. Download the template and keep its headings.');
  return grid.slice(1).map(r => { const o = {}; hdr.forEach((h, i) => { if (h) o[h] = r[i]; }); return o; });
}
function impBox(key) {
  const d = impDef(key);
  return '<p class="muted" style="margin-top:0">' + esc(d.note || '') + '</p><div class="imp-steps"><div class="imp-s"><b>1</b><div><b>Download the template</b><div class="small muted">Fill it in Excel. Keep the first row as it is.</div><button type="button" class="btn sm" data-act="impTpl" data-a="' + key + '">' + ic('download') + ' Template (.xlsx)</button></div></div>' +
    '<div class="imp-s"><b>2</b><div><b>Choose your file</b><div class="small muted">Excel (.xlsx, .xls) or CSV.</div><input type="file" accept=".xlsx,.xls,.csv" data-impfile="' + key + '"></div></div></div><div id="imp-out"></div>' +
    '<div class="small muted" style="margin-top:10px">Columns: ' + d.cols.map(c => esc(c.h) + (c.req ? '<b class="neg">*</b>' : '')).join(' · ') + '</div>';
}
ACT.impOpen = key => { const d = impDef(key); if (d.mod) need(d.mod, 'create'); IMP.key = key; IMP.rows = null; closeAllOv(); openView('Import ' + esc(d.title) + ' from Excel', impBox(key), '<button type="button" class="btn" data-close>Cancel</button><button type="button" class="btn pri" id="imp-go" data-act="impGo" disabled>Import</button>', 760); };
ACT.impTpl = key => impTemplate(key);
document.addEventListener('change', async e => {
  const key = e.target.dataset && e.target.dataset.impfile; if (!key) return;
  const out = $('#imp-out'), go = $('#imp-go'); IMP.rows = null; if (go) go.disabled = true;
  try {
    const f = e.target.files[0]; if (!f) return; const rows = impParse(key, await f.arrayBuffer(), f.name); IMP.rows = rows; IMP.key = key;
    out.innerHTML = '<div class="imp-ok">' + ic('check') + ' <b>' + rows.length + ' row(s)</b> found in <b>' + esc(f.name) + '</b>. Click Import to add them.</div>' + linesTable(Object.keys(rows[0]).slice(0, 7), rows.slice(0, 4).map(r => Object.keys(rows[0]).slice(0, 7).map(k => esc(r[k]))));
    if (go) go.disabled = false;
  } catch (err) { out.innerHTML = '<div class="ferr">' + esc(err.message || err) + '</div>'; }
});
ACT.impGo = () => {
  if (!IMP.rows) return; const d = impDef(IMP.key), jobs = d.run(IMP.rows), ok = [], bad = [];
  jobs.forEach((job, i) => { try { ok.push(job()); } catch (e) { bad.push('Record ' + (i + 1) + ': ' + (e.message || e)); } });
  closeAllOv(); render();
  if (ok.length) toast('Imported ' + ok.length + ' ' + (bad.length ? 'and skipped ' + bad.length : 'record(s)'), bad.length ? 'warn' : 'ok'); else toast('Nothing was imported', 'err');
  if (bad.length) openView('Import result', '<p><b class="pos">' + ok.length + ' imported</b> · <b class="neg">' + bad.length + ' skipped</b></p><div class="ferr" style="white-space:pre-wrap">' + bad.slice(0, 40).map(esc).join('\n') + (bad.length > 40 ? '\n…' : '') + '</div><p class="small muted">Fix those rows in your file and import them again. Rows already imported are not repeated if you import only the fixed ones.</p>', '<button type="button" class="btn pri" data-close>Close</button>', 700);
  log('Imported', 'Excel import', d.title, ok.length + ' ok, ' + bad.length + ' skipped'); save();
};
ACT.mstImp = () => ACT.impOpen('m:' + MST.cur);

/* --- main.js --- */
/* ===================== boot ===================== */
(function boot() {
  let storageOK = true;
  try { localStorage.setItem('sai_erp_probe', '1'); localStorage.removeItem('sai_erp_probe'); } catch (e) { storageOK = false; }
  try { const th = localStorage.getItem(THEME_KEY); if (th) document.documentElement.setAttribute('data-theme', th); } catch (e) { }
  DB = dbLoad(); if (!DB) seedDemo();
  try { const sid = localStorage.getItem(SESS_KEY); if (sid) { const u = DB.users.find(x => x.id === sid && x.active); if (u) ctx.user = u; } } catch (e) { }
  if (ctx.user) { const g = routeFromHash(); route = g && resolve(g) ? g : firstAllowed(); }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const o = $$('.ov').pop(); if (o) o.remove(); } });
  render();
  if (!storageOK) toast('Browser storage is unavailable here, so changes last only until you reload. Use Settings → Data to download a backup.', 'warn');
})();
