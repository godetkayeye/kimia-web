'use client';

import Table from '@core/components/table';
import { useTanStackTable } from '@core/components/table/custom/use-TanStack-Table';
import TablePagination from '@core/components/table/pagination';
import Filters from './filters';
import { TableVariantProps } from 'rizzui';
import { useDeleteZoneMutation, useGetZonesQuery } from '@core/services/zoneQuery'
import { getColumns } from './columns'
import { Zone } from '@core/types/zone'
import toast from 'react-hot-toast'
import { useEffect, useState } from 'react'

export default function ZoneTable({
  className,
  variant = 'modern',
  hideFilters = false,
  hidePagination = false,
}: {
  className?: string;
  hideFilters?: boolean;
  hidePagination?: boolean;
  variant?: TableVariantProps;
}) {
  const [deleteZone] = useDeleteZoneMutation();
  const { data = [], isLoading } = useGetZonesQuery({});
  const [tableData, setTableData] = useState<Zone[]>([]);

  const handleDeleteRow = async (row: any) => {
    try {
      await deleteZone(row.id).unwrap();
      toast.success('Zone supprimée avec succès');
    } catch (error) {
      toast.error('Une erreur est survenue lors de la suppression');
      console.error(error);
    }
  };

  const { table, setData } = useTanStackTable({
    tableData,
    columnConfig: getColumns({ handleDeleteRow }),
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
    if (!isLoading && data.length > 0) {
      setTableData(data);
      setData(data);
    }
  }, [data, isLoading, setData]);

  return (
    <div className={className}>
      {!hideFilters && <Filters table={table} />}
      <Table
        table={table}
        variant={variant}
        isLoading={isLoading}
        classNames={{
          container: 'border border-muted rounded-md border-t-0',
          rowClassName: 'last:border-0',
        }}
      />
      {!hidePagination && <TablePagination table={table} className="py-4" />}
    </div>
  );
}
