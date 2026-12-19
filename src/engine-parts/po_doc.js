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
ACT.soCopy = id => { const p = byId('sos', id); closeAllOv(); openView('Sales order copy · ' + esc(p.no), '<div class="pd-wrap">' + poDocHTML(p, 'so') + '</div>', btn('soView', id, 'Order details') + btn('soPDF', id, ic('download') + ' Download PDF', 'hot'), 900); };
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
