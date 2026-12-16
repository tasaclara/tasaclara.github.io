/* Generación de reportes PDF con jsPDF + AutoTable (vendor/).
 * TC.pdf.report(opts) arma el documento y lo descarga al instante. */
(function (TC) {
  var TEAL = [11, 93, 99], CORAL = [242, 84, 91], INK = [20, 22, 26], GREY = [100, 110, 115];
  /* Helvetica de jsPDF usa WinAnsi: normaliza caracteres fuera de ese rango */
  function t(s) {
    return String(s == null ? '' : s).replace(/[≥]/g, '>=').replace(/[≤]/g, '<=').replace(/[—–]/g, '-')
      .replace(/[·]/g, '|').replace(/[“”]/g, '"').replace(/[^\x00-\xFF]/g, '');
  }
  var dl = null;
  /* En el visor de artefactos de Claude las descargas pasan por claude.use('downloads') */
  if (window.claude && typeof window.claude.use === 'function') {
    window.claude.use('downloads').then(function (ns) { dl = ns; }).catch(function () {});
  }

  function deliver(doc, filename) {
    if (dl) {
      return dl.save({ filename: filename, data: doc.output('blob') }).then(function () { return 'saved'; })
        .catch(function (e) { if (e && e.code === 'declined') return 'declined'; doc.save(filename); return 'saved'; });
    }
    doc.save(filename);
    return Promise.resolve('saved');
  }

  TC.pdf = {
    available: function () { return !!(window.jspdf && window.jspdf.jsPDF); },
    /* opts: { title, subtitle, filters:[[label,value]], head:[], body:[[]], education:{title,summary,glossary[]}, filename, notes[] } */
    report: function (o) {
      if (!TC.pdf.available()) return Promise.reject(new Error('jsPDF no cargó'));
      var doc = new window.jspdf.jsPDF({ orientation: o.landscape ? 'landscape' : 'portrait', unit: 'pt', format: 'a4' });
      var W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 40, y = 0;

      doc.setFillColor.apply(doc, TEAL); doc.rect(0, 0, W, 64, 'F');
      doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(18);
      doc.text(t(TC.config.appName), M, 30);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10);
      doc.text(t('Reporte generado el ' + TC.u.dateTime()), M, 48);
      doc.text(t(o.kind || 'Búsqueda'), W - M, 30, { align: 'right' });

      y = 92; doc.setTextColor.apply(doc, INK); doc.setFont('helvetica', 'bold'); doc.setFontSize(15);
      doc.text(t(o.title), M, y);
      if (o.subtitle) { y += 16; doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor.apply(doc, GREY); doc.text(t(o.subtitle), M, y); }

      y += 14;
      doc.autoTable({
        startY: y, margin: { left: M, right: M }, theme: 'plain',
        head: [['Filtro aplicado', 'Valor']], body: (o.filters || []).map(function (r) { return [t(r[0]), t(r[1])]; }),
        headStyles: { fillColor: [230, 247, 246], textColor: TEAL, fontStyle: 'bold' },
        styles: { fontSize: 9, cellPadding: 4 }, columnStyles: { 0: { cellWidth: 170, fontStyle: 'bold' } }
      });
      y = doc.lastAutoTable.finalY + 18;

      doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor.apply(doc, INK);
      doc.text(t(o.tableTitle || 'Productos'), M, y);
      doc.autoTable({
        startY: y + 8, margin: { left: M, right: M }, theme: 'striped',
        head: [o.head.map(t)], body: o.body.map(function (r) { return r.map(t); }),
        headStyles: { fillColor: TEAL, textColor: 255, fontSize: 8.5, valign: 'middle' },
        styles: { fontSize: 8.2, cellPadding: 4, overflow: 'linebreak', valign: 'top' },
        alternateRowStyles: { fillColor: [245, 250, 250] },
        columnStyles: o.firstColWidth ? { 0: { cellWidth: o.firstColWidth, fontStyle: 'bold' } } : {}
      });
      y = doc.lastAutoTable.finalY + 14;
      (o.notes || []).forEach(function (n) {
        doc.setFont('helvetica', 'italic'); doc.setFontSize(8); doc.setTextColor.apply(doc, GREY);
        var ln = doc.splitTextToSize(t(n), W - 2 * M); if (y + ln.length * 10 > H - 50) { doc.addPage(); y = 50; }
        doc.text(ln, M, y); y += ln.length * 10 + 2;
      });

      if (o.education) {
        var e = o.education;
        y += 10; if (y > H - 160) { doc.addPage(); y = 50; }
        doc.setDrawColor.apply(doc, CORAL); doc.setLineWidth(2); doc.line(M, y, M, y + 18);
        doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor.apply(doc, INK);
        doc.text(t('Educación financiera: ' + e.title.replace(/^¿|\?$/g, '')), M + 10, y + 13);
        y += 30; doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5);
        var sm = doc.splitTextToSize(t(e.summary), W - 2 * M); doc.text(sm, M, y); y += sm.length * 12 + 6;
        doc.autoTable({
          startY: y, margin: { left: M, right: M }, theme: 'grid',
          head: [['Término', 'En palabras simples']], body: e.glossary.map(function (g) { return [t(g.term), t(g.def)]; }),
          headStyles: { fillColor: CORAL, textColor: 255 }, styles: { fontSize: 8.5, cellPadding: 4 },
          columnStyles: { 0: { cellWidth: 130, fontStyle: 'bold' } }
        });
      }

      var pages = doc.getNumberOfPages();
      for (var i = 1; i <= pages; i++) {
        doc.setPage(i); doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); doc.setTextColor.apply(doc, GREY);
        doc.text(doc.splitTextToSize(t('Información referencial con fines educativos. ' + TC.config.sampleDataNotice +
          ' Confirma tasas y condiciones con cada entidad regulada por ASFI o APS antes de contratar.'), W - 2 * M - 60), M, H - 26);
        doc.text(i + ' / ' + pages, W - M, H - 26, { align: 'right' });
      }
      return deliver(doc, o.filename || 'reporte.pdf');
    }
  };
})(window.TC);
