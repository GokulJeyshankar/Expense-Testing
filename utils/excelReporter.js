const ExcelJS = require('exceljs');

// ============================================================
// Excel Report Generator - Tester: Gokul.J
// ============================================================

class ExcelReporter {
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
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Test Results');

    // ---- Report Info Rows ----
    worksheet.mergeCells('A1:D1');
    const titleCell = worksheet.getCell('A1');
    titleCell.value = 'Vmasoft - Test Automation Report';
    titleCell.font = { size: 16, bold: true, color: { argb: 'FF29ABE2' } };
    titleCell.alignment = { horizontal: 'center' };

    worksheet.getCell('A2').value = 'Tester Name';
    worksheet.getCell('B2').value = this.testerName;
    worksheet.getCell('A3').value = 'Project';
    worksheet.getCell('B3').value = this.projectName;
    worksheet.getCell('A4').value = 'Application';
    worksheet.getCell('B4').value = this.testUrl;
    worksheet.getCell('A5').value = 'Report Date';
    worksheet.getCell('B5').value = new Date().toLocaleString();

    ['A2', 'A3', 'A4', 'A5'].forEach(addr => {
      worksheet.getCell(addr).font = { bold: true };
    });

    // ---- Summary ----
    const total = this.results.length;
    const passed = this.results.filter(r => r.status === 'passed').length;
    const failed = total - passed;

    worksheet.getCell('A7').value = 'Total';
    worksheet.getCell('B7').value = total;
    worksheet.getCell('C7').value = 'Passed';
    worksheet.getCell('D7').value = passed;
    worksheet.getCell('A8').value = 'Failed';
    worksheet.getCell('B8').value = failed;
    worksheet.getCell('C8').value = 'Pass %';
    worksheet.getCell('D8').value = (total ? Math.round((passed / total) * 100) : 0) + '%';
    worksheet.getCell('A7').font = { bold: true };
    worksheet.getCell('C7').font = { bold: true };
    worksheet.getCell('A8').font = { bold: true };
    worksheet.getCell('C8').font = { bold: true };

    // ---- Test Case Table ----
    const headerRow = worksheet.getRow(10);
    headerRow.values = ['#', 'Test Case', 'Status', 'Duration (ms)', 'Details'];
    headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    headerRow.eachCell(cell => {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF34495E' } };
    });

    this.results.forEach((r, i) => {
      const row = worksheet.getRow(11 + i);
      row.values = [
        i + 1,
        r.testCase,
        r.status.toUpperCase(),
        r.duration,
        r.status === 'passed' ? 'Completed successfully' : (r.error || 'Failed').substring(0, 100)
      ];
      // Color status cell
      const statusCell = row.getCell(3);
      statusCell.font = {
        bold: true,
        color: { argb: r.status === 'passed' ? 'FF8CC63F' : 'FFE74C3C' }
      };
    });

    worksheet.columns = [
      { key: 'a', width: 6 },
      { key: 'b', width: 40 },
      { key: 'c', width: 14 },
      { key: 'd', width: 16 },
      { key: 'e', width: 55 }
    ];

    await workbook.xlsx.writeFile('excel-report.xlsx');
    console.log('Excel report saved: excel-report.xlsx (Tester: ' + this.testerName + ')');
  }
}

module.exports = ExcelReporter;
