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
