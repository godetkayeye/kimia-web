'use client';

import { useRouter } from 'next/navigation';
import { Button, Modal } from 'rizzui';
import { PiPlusBold, PiDownloadBold } from 'react-icons/pi';
import cn from '@core/utils/class-names';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import QuickInvoiceModal from '@/app/shared/financial/invoices/create/quick-invoice-modal';
import { useGetBoxesQuery } from '@/services/boxesQuery';
import { useGetInvoicesQuery } from '@/services/invoicesQuery';
import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import DatePicker from 'react-datepicker'; // Ensure you have installed react-datepicker
import 'react-datepicker/dist/react-datepicker.css';

const QuickInvoiceForm = dynamic(
  () => import('@/app/shared/financial/invoices/create/quick-invoice-modal'),
  { ssr: false }
);

interface HeaderActionsProps {
  className?: string;
  create?: boolean;
  invite?: boolean;
}

export default function InvoiceHeaderActions({ className, create = false, invite = false }: HeaderActionsProps) {
  const router = useRouter();
  const [openModal, setOpenModal] = useState(false);
  const [openDateModal, setOpenDateModal] = useState(false);
  const [isRange, setIsRange] = useState(false); // Toggle between single date and date range
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const [endDate, setEndDate] = useState<Date | null>(null);
  const { data: boxes, isLoading: isBoxesLoading } = useGetBoxesQuery({});
  const { data: listInvoices, isLoading: isOperationsLoading } = useGetInvoicesQuery({});

  async function handleExportReceipts() {
    if (!startDate) return;

    const startDateString = startDate.toLocaleDateString('fr-CA');
    const endDateString = endDate ? endDate.toLocaleDateString('fr-CA') : startDateString;

    const filteredReceipts = listInvoices?.filter((listInvoice) => {
      const listInvoiceDate = new Date(listInvoice.createdAt).toLocaleDateString('fr-CA');
      return listInvoiceDate >= startDateString && listInvoiceDate <= endDateString;
    });

    if (!filteredReceipts || filteredReceipts.length === 0) {
      console.warn('Aucun reçu trouvé pour la période sélectionnée.');
      return;
    }

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Reçus Journaliers');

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

    const logoImageId = workbook.addImage({
      base64: logoBase64 as string,
      extension: 'png',
    });

    worksheet.addImage(logoImageId, {
      tl: { col: 3, row: 1 },
      ext: { width: 350, height: 100 },
    });

    worksheet.addRow([]);
    worksheet.addRow([]);
    worksheet.addRow([]);
    worksheet.addRow([]);
    worksheet.addRow([]);
    worksheet.addRow([]);

    const headers = [
      'N°',
      'Dates',
      'Reçu N°',
      'Facture N°',
      'Montants en $',
      'Montants en Fc',
      'Clients',
    ];

    // Restore original column widths for the tables
    worksheet.columns = [
      { width: 5 },  // N°
      { width: 10 }, // Dates
      { width: 30 }, // Reçu N°
      { width: 30 }, // Facture N°
      { width: 18 }, // Montants en $
      { width: 18 }, // Montants en Fc
      { width: 40 }, // Clients
    ];

    // Function to add a table to the worksheet
    function addTableToWorksheet(data, title) {
      worksheet.addRow([title]).font = { bold: true, size: 14 };
      worksheet.addRow([]);
      const headerRow = worksheet.addRow(headers);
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

      let totalUSD = 0;
      let totalCDF = 0;

      data.forEach((item, index) => {
        const amountUSD = item.currency.symbol === '$' ? item.amount : 0;
        const amountCDF = item.currency.symbol === 'Fc' ? item.amount : 0;

        totalUSD += amountUSD;
        totalCDF += amountCDF;

        const formattedDate = new Date(item.createdAt).toLocaleDateString('fr-FR', {
          day: '2-digit',
          month: 'long',
        });

        const row = worksheet.addRow([
          index + 1,
          formattedDate,
          item.reference || '-',
          item.paymentReference || '-',
          amountUSD.toFixed(2),
          amountCDF.toFixed(2),
          item.clientName || 'Incognito',
        ]);
        row.eachCell((cell, colNumber) => {
          cell.alignment = {
            vertical: 'middle',
            horizontal: colNumber === 2 ? 'center' : colNumber === 5 || colNumber === 6 ? 'right' : 'left',
            wrapText: true,
          };
        });
      });

      const totalRow = worksheet.addRow([
        '',
        'TOTAL',
        '',
        '',
        totalUSD.toFixed(2),
        totalCDF.toFixed(2),
        '',
      ]);

      totalRow.eachCell((cell, colNumber) => {
        cell.font = { bold: true, size: 12 };
        cell.alignment = {
          vertical: 'middle',
          horizontal: colNumber === 5 || colNumber === 6 ? 'right' : 'left',
          wrapText: true,
        };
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

      worksheet.mergeCells(totalRow.number, 2, totalRow.number, 4);

      return { totalUSD, totalCDF };
    }

    // Filter data for CTX-DIGI/ and ACTG
    const ctxDigiData = filteredReceipts.filter((item) => item.paymentReference.startsWith('CTX-DIGI/'));
    const actgData = filteredReceipts.filter((item) => item.paymentReference.startsWith('ACTG'));

    // Add tables to the worksheet
    const ctxDigiTotals = addTableToWorksheet(ctxDigiData, 'CTX-DIGI');
    worksheet.addRow([]);
    const actgTotals = addTableToWorksheet(actgData, 'ACTG');

    // Add a third table for the combined totals
    worksheet.addRow([]);
    worksheet.addRow(['Totaux des Groupes']).font = { bold: true, size: 14 };
    worksheet.addRow([]);
    const summaryHeaders = ['N°', 'Nom de la Facture', 'Montants en $', 'Montants en Fc'];
    const summaryHeaderRow = worksheet.addRow(summaryHeaders);
    summaryHeaderRow.eachCell((cell) => {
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

    const summaryData = [
      [1, 'CTX-DIGI', ctxDigiTotals.totalUSD.toFixed(2), ctxDigiTotals.totalCDF.toFixed(2)],
      [2, 'ACTG', actgTotals.totalUSD.toFixed(2), actgTotals.totalCDF.toFixed(2)],
    ];

    summaryData.forEach((row) => {
      const dataRow = worksheet.addRow(row);
      dataRow.eachCell((cell, colNumber) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' },
        };
        cell.alignment = {
          vertical: 'middle',
          horizontal: colNumber === 3 || colNumber === 4 ? 'right' : 'center',
          wrapText: true,
        };
      });
    });

    // Add a "Totaux" row to the third table
    const totalUSD = ctxDigiTotals.totalUSD + actgTotals.totalUSD;
    const totalCDF = ctxDigiTotals.totalCDF + actgTotals.totalCDF;
    const totalRow = worksheet.addRow(['', 'Totaux', totalUSD.toFixed(2), totalCDF.toFixed(2)]);
    totalRow.eachCell((cell, colNumber) => {
      cell.font = { bold: true, size: 12 };
      cell.alignment = { vertical: 'middle', horizontal: colNumber === 3 || colNumber === 4 ? 'right' : 'center' };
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

    // Add "Fait à Kinshasa" at the bottom of the worksheet
    worksheet.addRow([]);
    worksheet.addRow([]);
    const footerRow = worksheet.addRow([
      '',
      '',
      '',
      '',
      '',
      '',
      `Fait à Kinshasa, le ${new Date().toLocaleDateString('fr-FR')}, ${new Date().toLocaleTimeString('fr-FR')}`,
    ]);
    footerRow.getCell(7).alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };

    worksheet.pageSetup = {
      orientation: 'landscape',
      paperSize: 9,
      margins: {
        left: 0.5,
        right: 0.5,
        top: 0.5,
        bottom: 0.5,
        header: 0.3,
        footer: 0.3,
      },
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
    };

    workbook.xlsx.writeBuffer().then((buffer) => {
      const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      saveAs(blob, `Reçus_${startDateString}_à_${endDateString}.xlsx`);
    });

    setOpenDateModal(false); // Close the modal after export
  }

  return (
    <div className={cn(className, 'mt-4 flex flex-wrap items-center gap-4')}>
      {create && (
        <Button
          className="w-full text-xs @lg:w-auto sm:text-sm"
          onClick={() => setOpenModal(true)}
        >
          <PiPlusBold className="me-1.5 h-[17px] w-[17px]" />
          Créer un reçu
        </Button>
      )}
      <Button
        as="span"
        className="w-full @lg:w-auto bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md px-4 py-2 shadow-sm cursor-pointer"
        onClick={() => setOpenDateModal(true)}
        disabled={isOperationsLoading}
      >
        <PiDownloadBold className="me-1.5 h-[17px] w-[17px]" />
        Exporter reçus
      </Button>
      <QuickInvoiceModal isOpen={openModal} onClose={() => setOpenModal(false)} boxes={boxes || []} modalSize="lg" />
      <Modal isOpen={openDateModal} onClose={() => setOpenDateModal(false)} title="Choisir une période">
        <div className="p-10 pb-14">
          <div className="mb-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isRange}
                onChange={(e) => setIsRange(e.target.checked)}
                className="form-checkbox"
              />
              <span>Exporter une période (intervalle de dates)</span>
            </label>
          </div>
          {isRange ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">Date de début</label>
                <DatePicker
                  selected={startDate}
                  onChange={(date) => setStartDate(date)}
                  dateFormat="dd/MM/yyyy"
                  className="border border-gray-300 rounded-md p-2 w-full"
                  popperPlacement="bottom-start" // Use valid placement value
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">Date de fin</label>
                <DatePicker
                  selected={endDate}
                  onChange={(date) => setEndDate(date)}
                  dateFormat="dd/MM/yyyy"
                  className="border border-gray-300 rounded-md p-2 w-full"
                  minDate={startDate}
                  popperPlacement="bottom-start" // Use valid placement value
                />
              </div>
            </div>
          ) : (
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Date</label>
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                dateFormat="dd/MM/yyyy"
                className="border border-gray-300 rounded-md p-2 w-full"
                popperPlacement="bottom-start" // Use valid placement value
              />
            </div>
          )}
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpenDateModal(false)}>
              Annuler
            </Button>
            <Button onClick={handleExportReceipts}>Exporter</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}