import * as XLSX from 'xlsx';

export function exportToExcel(data: any[], headers: string[], fileName: string) {
  // Create a worksheet
  const worksheetData = [headers, ...data.map((item) => Object.values(item))];
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

  // Create a workbook and append the worksheet
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

  // Write the workbook to a file
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
}
