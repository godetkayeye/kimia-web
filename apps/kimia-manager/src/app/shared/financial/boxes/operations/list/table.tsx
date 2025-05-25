"use client";

import { columns } from "./columns";
import Table from "@/components/table";
import TableFooter from "@/components/table/footer";
import TablePagination from "@/components/table/pagination";
import { useTanStackTable } from "@/components/table/custom/use-TanStack-Table";
import { exportToCSV } from "@/utils/export-to-csv";
import Filters from "./filters";
import { Box } from "rizzui";
import toast from "react-hot-toast";

export default function OperationsListTable({data}: {data: any[]}) {

  const { table } = useTanStackTable<any>({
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
    },
  });


  const selectedData = table
    .getSelectedRowModel()
    .rows.map((row) => row.original);

  function handleExportData() {
    exportToCSV(
      selectedData,
      "ID,TrackingNumber,CustomerName,CustomerEmail,ShippingDate,Status,Cost,CreatedAt",
      `shipment_data_${selectedData.length}`
    );
  }

  const handleExportPdf = async () => {
    try {
      const selectedData = table.getSelectedRowModel().rows.map((row) => row.original);
      
      // Formatage des données pour le PDF
      const formattedData = selectedData.map(item => ({
        ID: item.id,
        Reference: item.reference,
        Caisse: item.box.name,
        Type: item.type,
        Montant: `${item.amount} ${item.currency.code}`,
        Date: new Date(item.createdAt).toLocaleDateString(),
        Operateur: item.createdBy.user?.fullName,
        Description: item.description || '-'
      }));

      // Appel à l'API pour générer le PDF
      const response = await fetch('/api/export/pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formattedData),
      });

      if (!response.ok) throw new Error('Erreur lors de la génération du PDF');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `export_${new Date().toISOString()}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Erreur lors de l\'export PDF:', error);
      toast.error('Erreur lors de l\'export PDF');
    }
  };

  return (
    <Box>
      <Filters table={table} />
      <Table
        table={table}
        variant="modern"
        classNames={{
          container: "border border-muted rounded-md",
          rowClassName: "last:border-0",
        }}
      />
      <TableFooter 
        table={table} 
        onExport={handleExportData}
        onExportPdf={handleExportPdf}
      />
      <TablePagination table={table} className="py-4" />
    </Box>
  );
}
