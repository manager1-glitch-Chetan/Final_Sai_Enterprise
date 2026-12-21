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
