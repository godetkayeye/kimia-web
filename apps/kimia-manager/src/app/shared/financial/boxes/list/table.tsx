'use client';

import { columns } from './columns';
import Table from '@core/components/table';
import TableFooter from '@core/components/table/footer';
import TablePagination from '@core/components/table/pagination';
import { useTanStackTable } from '@core/components/table/custom/use-TanStack-Table';
import Filters from './filters';
import { useEffect } from 'react';
import { useGetBoxesQuery, useDeleteBoxMutation } from '@core/services/boxQuery';
import toast from 'react-hot-toast';

export default function BoxesListTable() {
  const [deleteBox] = useDeleteBoxMutation();
  const { data, isLoading } = useGetBoxesQuery();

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

  return (
    <>
      <Filters table={table} />
      <Table
        table={table}
        variant="modern"
        classNames={{
          container: 'border border-muted rounded-md',
          rowClassName: 'last:border-0',
        }}
      />
      <TableFooter table={table} />
      <TablePagination table={table} className="py-4" />
    </>
  );
}
