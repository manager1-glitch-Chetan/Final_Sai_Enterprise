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
