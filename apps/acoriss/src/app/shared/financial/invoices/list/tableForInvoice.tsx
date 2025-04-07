'use client';

import { useEffect } from 'react';
import Table from '@core/components/table';
import { useTanStackTable } from '@core/components/table/custom/use-TanStack-Table';
import Filters from './filters';
import { invoiceListColumns } from './columns';
import TablePagination from '@core/components/table/pagination';
import TableFooter from '@core/components/table/footer';
import { exportToCSV } from '@core/utils/export-to-csv';
import { useDeleteInvoiceMutation, useGetInvoicesQuery } from '@/services/invoicesQuery.ts';
import { toast } from 'react-hot-toast';
import { Text } from 'rizzui';
import { Invoice } from '@/types/invoice';

export default function RecieptsTable() {
  const { data, isLoading, error } = useGetInvoicesQuery({});
  const [deleteInvoice] = useDeleteInvoiceMutation();

  const handleDeleteRow = async (row: Invoice|any) => {
    try {
      await deleteInvoice(row.id).unwrap();
      toast.success(
        <Text as="b">Facture supprimée avec succès</Text>
      );
    } catch (error) {
      console.error('Failed to delete invoice:', error);
      toast.error(
        <Text as="b">Une erreur est survenue lors de la suppression</Text>
      );
    }
  };

  const handleMultipleDelete = async (rows: Invoice[]|any) => {
    try {
      await Promise.all(rows.map(row => deleteInvoice(row.id).unwrap()));
      toast.success(
        <Text as="b">{rows.length} factures supprimées avec succès</Text>
      );
    } catch (error) {
      console.error('Failed to delete invoices:', error);
      toast.error(
        <Text as="b">Une erreur est survenue lors de la suppression multiple</Text>
      );
    }
  };

  const { table, setData } = useTanStackTable<any>({
    tableData: data ?? [],
    columnConfig: invoiceListColumns,
    options: {
      initialState: {
        pagination: {
          pageIndex: 0,
          pageSize: 10,
        },
      },
      meta: {
        handleDeleteRow,
        //handleMultipleDelete,
      },
      enableColumnResizing: false,
    },
  });

  useEffect(() => {
    if (!isLoading && data && data.length > 0) {
      setData(data);
    }
  }, [data, isLoading, setData]);

  const selectedData = table
    .getSelectedRowModel()
    .rows.map((row) => row.original);

  function handleExportData() {
    if (selectedData.length === 0) {
      toast.error(
        <Text as="b">Veuillez sélectionner au moins une facture à exporter</Text>
      );
      return;
    }

    const headers = [
      'ID',
      'Numéro',
      'Client',
      'Date de paiement',
      'Statut',
      'Montant',
      'Devise',
      'Créé le'
    ].join(',');

    const formattedData: any = selectedData.map(invoice => ({
      id: invoice.id,
      number: invoice.reference,
      customer: invoice.client ? invoice.client?.name : invoice.clientName ? invoice.clientName : '-',
      dueDate: invoice.soldAt ? new Date(invoice.soldAt).toLocaleDateString() : '-',
      status: invoice.status,
      amount: invoice.amount,
      currency: invoice.currency?.code,
      createdAt: new Date(invoice.createdAt).toLocaleDateString(),
    }));

    exportToCSV(
      formattedData,
      headers,
      `factures_${selectedData.length}_${new Date().toISOString().split('T')[0]}`
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <Text as="b" className="text-red-500">
          Une erreur est survenue lors du chargement des factures
        </Text>
      </div>
    );
  }

  return (
    <div className="@container">
      <Filters table={table} />
      <Table
        table={table}
        variant="modern"
        isLoading={isLoading}
        classNames={{
          container: 'border border-muted rounded-md',
          rowClassName: 'last:border-0',
        }}
      />
      <TableFooter 
        table={table} 
        onExport={handleExportData}
      />
      <TablePagination 
        table={table} 
        className="py-4"
      />
    </div>
  );
}