'use client';

import { useEffect, useState } from 'react';
import { useGetBoxOperationsQuery } from '@/services/boxOperationsQuery';
import { columns } from './columns';
import Table from '@core/components/table';
import TableFooter from '@core/components/table/footer.tsx';
import TablePagination from '@core/components/table/pagination.tsx';
import { useTanStackTable } from '@core/components/table/custom/use-TanStack-Table.ts';
import { Box } from 'rizzui';
import * as XLSX from 'xlsx';

export default function LastOperationsTable() {
  const { data: operations, isLoading } = useGetBoxOperationsQuery({});
  const [filteredOperations, setFilteredOperations] = useState([]);

  useEffect(() => {
    if (operations) {
      // Sort operations by date in ascending order and display the first 5
      const sortedOperations = [...operations].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setFilteredOperations(sortedOperations.slice(0, 5));
    }
  }, [operations]);

  const { table, setData } = useTanStackTable<any>({
    tableData: filteredOperations ?? [],
    columnConfig: columns,
    options: {
      initialState: {
        pagination: {
          pageIndex: 0,
          pageSize: 5,
        },
      },
      enableColumnResizing: false,
    },
  });

  useEffect(() => {
    if (!isLoading && filteredOperations) {
      setData(filteredOperations);
    }
  }, [filteredOperations, isLoading, setData]);

  const selectedData = table
    .getSelectedRowModel()
    .rows.map((row) => row.original);

  function handleExportData() {
    const currentDate = new Date().toLocaleDateString('fr-CA'); // Format: YYYY-MM-DD
    const fileName = `Rapport_caisse_${currentDate}`;
    const headers = [
      'ID',
      'Caisse',
      'Type',
      'Montant',
      'Date',
      'Opérateur',
      'Description',
    ];

    const data = selectedData.map((item) => ({
      ID: item.id,
      Caisse: item.box.name,
      Type: item.type,
      Montant: `${item.amount} ${item.currency.code}`,
      Date: new Date(item.createdAt).toLocaleDateString(),
      Opérateur: item.createdBy.user?.fullName,
      Description: item.description || '-',
    }));

    exportToExcel(data, headers, fileName); // Use the Excel export utility
  }

  return (
    <Box>
      <Table
        table={table}
        variant="modern"
        classNames={{
          container: 'border border-muted rounded-md',
          rowClassName: 'last:border-0',
        }}
      />
      <TableFooter table={table} onExport={handleExportData} />
      <TablePagination table={table} className="py-4" />
    </Box>
  );
}
function exportToExcel(
  data: { ID: any; Caisse: any; Type: any; Montant: string; Date: string; Opérateur: any; Description: any; }[],
  headers: string[],
  fileName: string
) {
  // Create a worksheet from the data
  const worksheetData = [headers, ...data.map(item => Object.values(item))];
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

  // Create a workbook and append the worksheet
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

  // Write the workbook to a file
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
}

