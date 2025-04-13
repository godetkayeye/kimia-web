'use client';

import { columns } from './columns';
import Table from '@core/components/table';
import TableFooter from '@core/components/table/footer.tsx';
import TablePagination from '@core/components/table/pagination.tsx';
import { useTanStackTable } from '@core/components/table/custom/use-TanStack-Table.ts';
import Filters from './filters.tsx';
import { useEffect } from 'react';
import { useGetBoxesQuery } from '@/services/boxesQuery.ts';
import { useDeleteBoxMutation } from '@/services/boxesQuery';
import toast from 'react-hot-toast';
import { Box, Button } from 'rizzui';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export default function BoxesListTable() {
  const [deleteBox] = useDeleteBoxMutation();
  const { data, isLoading } = useGetBoxesQuery({});

  const handleDeleteRow = async (row: any) => {
    try {
      await deleteBox(row.id).unwrap();
      toast.success('Caisse supprimée avec succès');
    } catch (error) {
      toast.error('Une erreur est survenue lors de la suppression');
      console.error(error);
    }
  };

  const { table, setData } = useTanStackTable<any>({
    tableData: data ?? [],
    columnConfig: columns,
    options: {
      initialState: {
        pagination: {
          pageIndex: 0,
          pageSize: 10,
        },
      },
      enableColumnResizing: false,
      meta: {
        handleDeleteRow,
      },
    },
  });

  useEffect(() => {
    if (!isLoading && data && data.length > 0) setData(data);
  }, [data, isLoading, setData]);

  const selectedData = table
    .getSelectedRowModel()
    .rows.map((row) => row.original);

  function handleExportPDF(allData: boolean) {
    const currentDate = new Date().toLocaleDateString('fr-CA'); // Format: YYYY-MM-DD
    const title = `Rapport des Caisses - ${currentDate}`;
    const footer = `Fait à Kinshasa, ${currentDate}`;
    const headers = ['ID', 'Nom', 'Description', 'Type', 'Devise', 'Solde', 'État', 'Date'];

    const dataToExport = allData ? data : selectedData;

    const rows = dataToExport.map((item: Box) => [
      item.id,
      item.name,
      item.description || '',
      item.type,
      item.currency?.code,
      item.balance,
      item.isActive ? 'Actif' : 'Inactif',
      new Date().toLocaleDateString(),
    ]);

    const doc = new jsPDF({ orientation: 'landscape' });

    // Add title
    doc.setFontSize(16);
    doc.text(title, 140, 20, { align: 'center' });

    // Add table
    doc.autoTable({
      startY: 30,
      head: [headers],
      body: rows,
      theme: 'grid',
      headStyles: { fillColor: [41, 128, 185] }, // Custom header color
      styles: { fontSize: 10 },
    });

    // Add footer
    doc.setFontSize(10);
    doc.text(footer, 280, doc.internal.pageSize.height - 10, { align: 'right' });

    // Save the PDF
    doc.save(`Rapport_caisse_${currentDate}.pdf`);
  }

  return (
    <>
      <Filters table={table} />
      <div className="flex justify-end gap-4 mb-4">
        <Button
          variant="outline"
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md px-4 py-2 shadow-sm"
          onClick={() => handleExportPDF(true)}
        >
          Exporter toutes les caisses (PDF)
        </Button>
        <Button
          variant="outline"
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md px-4 py-2 shadow-sm"
          onClick={() => handleExportPDF(false)}
        >
          Exporter les caisses sélectionnées (PDF)
        </Button>
      </div>
      <Table
        table={table}
        variant="modern"
        classNames={{
          container: 'border border-muted rounded-md',
          rowClassName: 'last:border-0',
        }}
      />
      <TableFooter table={table} onExport={() => handleExportPDF(false)} />
      <TablePagination table={table} className="py-4" />
    </>
  );
}
