const PDFDocument = require('pdfkit');
const fs = require('fs');

// ============================================================
// Vmasoft PDF Report Generator
// Logo + Tester name: Gokul.J + Pass/Fail + URL + Test details
// ============================================================

class PdfReporter {
  constructor(options = {}) {
    this.results = [];
    this.testerName = options.testerName || 'Gokul.J';
    this.projectName = options.projectName || 'Expense-Testing';
    this.testUrl = options.testUrl || 'https://invoice.bestmummy.co.in/';
  }

  onTestEnd(test, result) {
    this.results.push({
      testCase: test.title,
      status: result.status,
      duration: result.duration,
      error: result.error ? result.error.message : ''
    });
  }

  async onEnd() {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const stream = fs.createWriteStream('test-report.pdf');
    doc.pipe(stream);

    // Colors
    const blue = '#29ABE2';
    const green = '#8CC63F';
    const darkText = '#333333';
    const grayText = '#777777';
    const red = '#E74C3C';
    const orange = '#F39C12';

    // ---- Header background ----
    doc.rect(0, 0, doc.page.width, 120).fill('#F7F9FA');

    // ---- Vmasoft LOGO (drawn) ----
    const cx = 70, cy = 45;
    doc.save();
    doc.moveTo(cx - 18, cy).lineTo(cx, cy + 38).lineWidth(12).strokeColor(blue).stroke();
    doc.moveTo(cx, cy + 38).lineTo(cx + 20, cy - 4).lineWidth(12).strokeColor(green).stroke();
    doc.restore();

    doc.fontSize(22).font('Helvetica-Bold').fillColor(blue)
      .text('Vma', cx + 30, cy + 2);
    const vw = doc.widthOfString('Vma');
    doc.fillColor(green).text('soft', cx + 30 + vw, cy + 2);

    doc.fontSize(7).font('Helvetica').fillColor(grayText)
      .text('Smart Software with AI Solutions', cx + 31, cy + 28);

    doc.fontSize(18).font('Helvetica-Bold').fillColor(darkText)
      .text('Test Automation Report', doc.page.width - 250, 40, { width: 220, align: 'right' });
    doc.fontSize(9).font('Helvetica').fillColor(grayText)
      .text(this.projectName, doc.page.width - 250, 66, { width: 220, align: 'right' });

    let y = 145;

    // ---- Info section ----
    doc.fontSize(10).font('Helvetica-Bold').fillColor(darkText).text('Report Details', 50, y);
    y += 18;
    doc.fontSize(9).font('Helvetica').fillColor(grayText);
    doc.text(`Tester Name  : ${this.testerName}`, 50, y); y += 14;
    doc.text(`Report Date  : ${new Date().toLocaleString()}`, 50, y); y += 14;
    doc.text(`Application  : ${this.testUrl}`, 50, y); y += 14;
    doc.text(`Browser      : Chromium (Headed)`, 50, y); y += 14;
    doc.text(`Tool         : Playwright Test Automation`, 50, y); y += 24;

    // ---- Summary counts ----
    const total = this.results.length;
    const passed = this.results.filter(r => r.status === 'passed').length;
    const failed = total - passed;
    const passPct = total ? Math.round((passed / total) * 100) : 0;

    doc.fontSize(10).font('Helvetica-Bold').fillColor(darkText).text('Test Summary', 50, y);
    y += 18;

    const boxW = 110, boxH = 60, gap = 15;
    const boxes = [
      { label: 'TOTAL', value: total, color: '#3498DB' },
      { label: 'PASSED', value: passed, color: green },
      { label: 'FAILED', value: failed, color: red },
      { label: 'PASS %', value: passPct + '%', color: orange },
    ];

    boxes.forEach((b, i) => {
      const bx = 50 + i * (boxW + gap);
      doc.roundedRect(bx, y, boxW, boxH, 6).fill(b.color);
      doc.fontSize(20).font('Helvetica-Bold').fillColor('#FFFFFF')
        .text(String(b.value), bx, y + 10, { width: boxW, align: 'center' });
      doc.fontSize(8).font('Helvetica').fillColor('#FFFFFF')
        .text(b.label, bx, y + 38, { width: boxW, align: 'center' });
    });
    y += boxH + 30;

    // ---- Test details table ----
    doc.fontSize(10).font('Helvetica-Bold').fillColor(darkText).text('Test Case Details', 50, y);
    y += 18;

    const cols = [
      { title: '#', width: 25 },
      { title: 'Test Case', width: 190 },
      { title: 'Status', width: 70 },
      { title: 'Duration', width: 70 },
      { title: 'Details', width: 135 },
    ];

    doc.rect(50, y, doc.page.width - 100, 20).fill('#34495E');
    let x = 50;
    doc.fontSize(8).font('Helvetica-Bold').fillColor('#FFFFFF');
    cols.forEach(c => {
      doc.text(c.title, x + 4, y + 6, { width: c.width });
      x += c.width;
    });
    y += 20;

    // Table rows (max 20 per page)
    this.results.slice(0, 20).forEach((r, i) => {
      if (y > doc.page.height - 120) {
        doc.addPage();
        y = 60;
      }
      const rowH = 24;
      doc.rect(50, y, doc.page.width - 100, rowH).fill(i % 2 === 0 ? '#F7F9FA' : '#FFFFFF');

      x = 50;
      doc.font('Helvetica').fontSize(8);
      doc.fillColor(darkText).text(String(i + 1), x + 4, y + 7, { width: cols[0].width }); x += cols[0].width;
      doc.fillColor(darkText).text(r.testCase, x + 4, y + 7, { width: cols[1].width }); x += cols[1].width;
      const isPass = r.status === 'passed';
      doc.fillColor(isPass ? green : red).font('Helvetica-Bold')
        .text(isPass ? 'PASS' : 'FAIL', x + 4, y + 7, { width: cols[2].width });
      doc.font('Helvetica'); x += cols[2].width;
      doc.fillColor(grayText).text((r.duration / 1000).toFixed(1) + 's', x + 4, y + 7, { width: cols[3].width }); x += cols[3].width;
      const detail = isPass ? 'Completed successfully' : (r.error || 'Failed').substring(0, 60);
      doc.fillColor(grayText).text(detail, x + 4, y + 7, { width: cols[4].width });

      y += rowH;
    });

    // ---- Footer ----
    doc.moveTo(50, doc.page.height - 60).lineTo(doc.page.width - 50, doc.page.height - 60)
      .lineWidth(0.5).strokeColor('#CCCCCC').stroke();
    doc.fontSize(7).font('Helvetica').fillColor(grayText)
      .text('Generated by Playwright Test Automation | Tester: ' + this.testerName + ' | Vmasoft - Smart Software with AI Solutions',
        50, doc.page.height - 50, { width: doc.page.width - 100, align: 'center' });

    doc.end();

    return new Promise((resolve) => stream.on('finish', () => {
      console.log('PDF report saved: test-report.pdf (Tester: ' + this.testerName + ')');
      resolve();
    }));
  }
}

module.exports = PdfReporter;
