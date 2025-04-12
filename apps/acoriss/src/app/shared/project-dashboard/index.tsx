'use client';

import { useEffect, useState } from 'react';
import { useGetBoxesQuery } from '@/services/boxesQuery';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from 'rizzui';
import ExportButton from "@shared//export-button.tsx";
import LastOperationsTable from '@/app/shared/financial/boxes/operations/list/last-operations-table.tsx';
import ExcelJS from 'exceljs'; // Import ExcelJS for advanced Excel styling
import { saveAs } from 'file-saver'; // To save the file in the browser

function LoadingIndicator() {
  return (
    <div className="flex justify-center items-center py-4">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500"></div>
    </div>
  );
}

function formatAmount(amount: number): string {
  return amount
    .toFixed(2)
    .replace(/\d(?=(\d{3})+\.)/g, '$& ') // Replace '.' with a space for thousands separator
    .replace('.', ','); // Replace '.' with ',' for decimal separator
}

export default function ProjectDashboard() {
  const { data: boxes, isLoading: isBoxesLoading } = useGetBoxesQuery({});
  const [currentBoxIndex, setCurrentBoxIndex] = useState(0);

  const currentBox = boxes?.[currentBoxIndex];

  useEffect(() => {
    if (boxes && boxes.length > 0) {
      const interval = setInterval(() => {
        setCurrentBoxIndex((prevIndex) => (prevIndex + 1) % boxes.length);
      }, 5000);

      return () => clearInterval(interval); 
    }
  }, [boxes]);

  const handlePreviousBox = () => {
    setCurrentBoxIndex((prevIndex) => (prevIndex - 1 + boxes.length) % boxes.length);
  };

  const handleNextBox = () => {
    setCurrentBoxIndex((prevIndex) => (prevIndex + 1) % boxes.length);
  };

  async function handleExportAllBoxes() {
    const currentDate = new Date();
    const fileName = `Rapport_caisse_${currentDate.toLocaleDateString('fr-CA')}.xlsx`;

    // Fetch the logo from the public folder and convert it to Base64
    const logoBase64 = await fetch('/logo.png')
      .then((response) => response.blob())
      .then((blob) => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string | null);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
      });

    // Define headers with sub-columns
    const headers = [
      'Caisses',
      { header: 'Soldes Initiaux', subHeaders: ['CDF', 'USD'] },
      { header: 'Entrées/ Retraits', subHeaders: ['CDF', 'USD'] },
      { header: 'Sorties/ Dépôts', subHeaders: ['CDF', 'USD'] },
      { header: 'Soldes à la clôture', subHeaders: ['CDF', 'USD'] },
    ];

    const data = boxes.map((item) => [
      item.name,
      item.currency?.code === 'CDF' ? formatAmount(item.balance) : '-', // Soldes Initiaux CDF
      item.currency?.code === 'USD' ? formatAmount(item.balance) : '-', // Soldes Initiaux USD
      '-', // Placeholder for Entrées/ Retraits CDF
      '-', // Placeholder for Entrées/ Retraits USD
      '-', // Placeholder for Sorties/ Dépôts CDF
      '-', // Placeholder for Sorties/ Dépôts USD
      '-', // Placeholder for Soldes à la clôture CDF
      '-', // Placeholder for Soldes à la clôture USD
    ]);

    // Calculate totals for each column
    const totals = [
      'Total', // Label for the total row
      formatAmount(data.reduce((sum, row) => sum + (row[1] !== '-' ? parseFloat(row[1].replace(/\s/g, '').replace(',', '.')) : 0), 0)), // Total Soldes Initiaux CDF
      formatAmount(data.reduce((sum, row) => sum + (row[2] !== '-' ? parseFloat(row[2].replace(/\s/g, '').replace(',', '.')) : 0), 0)), // Total Soldes Initiaux USD
      formatAmount(data.reduce((sum, row) => sum + (row[3] !== '-' ? parseFloat(row[3].replace(/\s/g, '').replace(',', '.')) : 0), 0)), // Total Entrées/ Retraits CDF
      formatAmount(data.reduce((sum, row) => sum + (row[4] !== '-' ? parseFloat(row[4].replace(/\s/g, '').replace(',', '.')) : 0), 0)), // Total Entrées/ Retraits USD
      formatAmount(data.reduce((sum, row) => sum + (row[5] !== '-' ? parseFloat(row[5].replace(/\s/g, '').replace(',', '.')) : 0), 0)), // Total Sorties/ Dépôts CDF
      formatAmount(data.reduce((sum, row) => sum + (row[6] !== '-' ? parseFloat(row[6].replace(/\s/g, '').replace(',', '.')) : 0), 0)), // Total Sorties/ Dépôts USD
      formatAmount(data.reduce((sum, row) => sum + (row[7] !== '-' ? parseFloat(row[7].replace(/\s/g, '').replace(',', '.')) : 0), 0)), // Total Soldes à la clôture CDF
      formatAmount(data.reduce((sum, row) => sum + (row[8] !== '-' ? parseFloat(row[8].replace(/\s/g, '').replace(',', '.')) : 0), 0)), // Total Soldes à la clôture USD
    ];

    // Create a new workbook and worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Rapport');

    // Add logo at the top center using Base64
    const logoImageId = workbook.addImage({
      base64: logoBase64 as string,
      extension: 'png',
    });
    worksheet.addImage(logoImageId, {
      tl: { col: 2, row: 0 }, // Top-left corner
      ext: { width: 300, height: 100 }, // Adjust dimensions as needed
    });

    // Leave more empty rows below the logo
    worksheet.addRow([]);
    worksheet.addRow([]);
    worksheet.addRow([]);
    worksheet.addRow([]);
    worksheet.addRow([]);

    // Set page orientation to landscape and adjust margins
    worksheet.pageSetup = {
      orientation: 'landscape', // Force landscape orientation
      paperSize: 9, // A4 paper size
      margins: {
        left: 0.5, // Left margin in inches
        right: 0.5, // Right margin in inches
        top: 0.5, // Top margin in inches
        bottom: 0.5, // Bottom margin in inches
        header: 0.3, // Header margin in inches
        footer: 0.3, // Footer margin in inches
      },
      fitToPage: true, // Ensure content fits on one page
      fitToWidth: 1, // Fit to one page wide
      fitToHeight: 0, // Allow unlimited height
    };

    // Add headers and subHeaders
    const headerRow = worksheet.addRow(
      headers.map((header) => (typeof header === 'string' ? header : header.header))
    );
    const subHeaderRow = worksheet.addRow(
      headers.flatMap((header) =>
        typeof header === 'string' ? [''] : header.subHeaders || ['']
      )
    );

    // Style headers
    headerRow.eachCell((cell) => {
      cell.font = { bold: true, size: 12 };
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'D9D9D9' },
      };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
    });

    // Style subHeaders
    subHeaderRow.eachCell((cell) => {
      cell.font = { bold: true, size: 11 };
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'EAEAEA' },
      };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
    });

    // Set column widths
    let colIndex = 1;
    headers.forEach((header) => {
      if (typeof header === 'string') {
        // Width for main headers
        worksheet.getColumn(colIndex).width = 28; // Example: width 28 for headers
        colIndex++;
      } else {
        // Width for subHeaders
        header.subHeaders.forEach(() => {
          worksheet.getColumn(colIndex).width = 14; // Example: width 14 for subHeaders
          colIndex++;
        });
      }
    });

    // Merge cells for main headers to encompass subHeaders
    colIndex = 1;
    headers.forEach((header) => {
      if (typeof header === 'string') {
        worksheet.mergeCells(1, colIndex, 2, colIndex); // Merge header and subHeader rows
        colIndex++;
      } else {
        const subHeaderCount = header.subHeaders.length;
        worksheet.mergeCells(1, colIndex, 1, colIndex + subHeaderCount - 1); // Merge across sub-columns
        colIndex += subHeaderCount;
      }
    });

    // Add data rows with borders and alignments
    data.forEach((row) => {
      const dataRow = worksheet.addRow(row);
      dataRow.eachCell((cell, colNumber) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' },
        };

        // Align amounts to the right, and align '-' and 'Caisse' to the center
        if (colNumber === 1 || cell.value === '-') {
          cell.alignment = { vertical: 'middle', horizontal: 'center' }; // Center align for 'Caisse' and '-'
        } else if (typeof cell.value === 'string' && cell.value.includes(',')) {
          cell.alignment = { vertical: 'middle', horizontal: 'right' }; // Right align for amounts
        }
      });
    });

    // Add totals row
    const totalRow = worksheet.addRow(totals);
    totalRow.eachCell((cell) => {
      cell.font = { bold: true }; // Make totals bold
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'D9D9D9' }, // Light gray background
      };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
      cell.alignment = { vertical: 'middle', horizontal: 'right' }; // Align totals to the right
    });
    totalRow.getCell(1).alignment = { vertical: 'middle', horizontal: 'center' }; // Center-align the "Total" label

    // Add footer text
    worksheet.addRow([]);
    worksheet.addRow([]);
    worksheet.addRow([
      '',
      '',
      '',
      '',
      '',
      '',
      `Fait à Kinshasa, le ${currentDate.toLocaleDateString('fr-FR')}, ${currentDate.toLocaleTimeString('fr-FR')}`,
    ]);

    // Generate the Excel file and trigger download
    workbook.xlsx.writeBuffer().then((buffer) => {
      const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      saveAs(blob, fileName);
    });
  }

  if (isBoxesLoading) {
    return <LoadingIndicator />;
  }

  if (!boxes || boxes.length === 0) {
    return <p className="text-center">Aucune caisse disponible.</p>;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md px-4 py-2 shadow-sm"
            onClick={handlePreviousBox}
          >
            ← Précédent
          </Button>
          <Button
            variant="outline"
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md px-4 py-2 shadow-sm"
            onClick={handleNextBox}
          >
            Suivant →
          </Button>
        </div>
        <Button
          variant="outline"
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md px-4 py-2 shadow-sm"
          onClick={handleExportAllBoxes}
        >
          Exporter Rapport
        </Button>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentBox.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5 }}
          className="border border-muted rounded-md p-6 shadow-md"
        >
          <h2 className="text-md font-semibold">Caisse: {currentBox.name}</h2>
          <p><strong>Solde:</strong> {formatAmount(currentBox.balance)} {currentBox.currency?.code}</p>
          <p><strong>Type:</strong> {currentBox.type}</p>
          <p><strong>État:</strong> {currentBox.isActive ? 'Actif' : 'Inactif'}</p>
          <p><strong>Description:</strong> {currentBox.description || 'Aucune description'}</p>
        </motion.div>
      </AnimatePresence>
      <div className="border border-muted rounded-md p-6 shadow-md">
        <h3 className="text-md font-semibold">Dernières opérations</h3>
        <LastOperationsTable />
      </div>
    </div>
  );
}
