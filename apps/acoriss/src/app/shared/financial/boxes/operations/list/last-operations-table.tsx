'use client';

import { useEffect, useState } from 'react';
import { useGetBoxOperationsQuery } from '@/services/boxOperationsQuery';
import { columns } from './columns';
import Table from '@core/components/table';
import TableFooter from '@core/components/table/footer.tsx';
import TablePagination from '@core/components/table/pagination.tsx';
import { useTanStackTable } from '@core/components/table/custom/use-TanStack-Table.ts';
import { exportToCSV } from '@core/utils/export-to-csv.ts';
import { Box } from 'rizzui';

export default function LastOperationsTable() {
  const { data: operations, isLoading } = useGetBoxOperationsQuery({});
  const [filteredOperations, setFilteredOperations] = useState([]);

  useEffect(() => {
    if (operations) {
      // Filter operations for boxes containing "Silikin"
      const silikinOperations = operations.filter((operation) =>
        operation.box.name.toLowerCase().includes('silikin')
      );
      setFilteredOperations(silikinOperations.slice(0, 5)); // Limit to the last 5 operations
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
    exportToCSV(
      selectedData,
      'ID,Caisse,Type,Montant,Date,Créé par,Description',
      `Rapport_caisse_silikin_${currentDate}`,
      (item) => ({
        ID: item.id,
        Caisse: item.box.name,
        Type: item.type,
        Montant: `${item.amount} ${item.currency.code}`,
        Date: new Date(item.createdAt).toLocaleDateString(),
        'Créé par': item.createdBy.user?.fullName,
        Description: item.description || '-',
      })
    );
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
