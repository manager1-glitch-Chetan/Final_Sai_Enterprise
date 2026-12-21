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
