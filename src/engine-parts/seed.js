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
