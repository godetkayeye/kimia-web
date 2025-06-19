'use client';

import Table from '@core/components/table';
import { useTanStackTable } from '@core/components/table/custom/use-TanStack-Table';
import TablePagination from '@core/components/table/pagination';
import Filters from './filters';
import { TableVariantProps } from 'rizzui';
import { useDeleteOrderMutation, useGetOrdersQuery } from '@core/services/orderQuery'
import { ordersColumns } from '@shared/orders/order-list/columns'
import { Order } from '@core/types/order'
import toast from 'react-hot-toast'
import { useEffect, useState } from 'react'
import { CustomExpandedComponent } from '@shared/orders/expanded-row'

export default function OrderTable({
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
  const [deleteOrder] = useDeleteOrderMutation();
  const { data = [], isLoading } = useGetOrdersQuery({});
  const [tableData, setTableData] = useState<Order[]>([]);

  const handleDeleteRow = async (row: any) => {
    try {
      await deleteOrder(row.id).unwrap();
      toast.success('Membre supprimé avec succès');
      //onDeleteSuccess?.();
    } catch (error) {
      toast.error('Une erreur est survenue lors de la suppression');
      console.error(error);
    }
  };

  const { table, setData } = useTanStackTable({
    tableData,
    columnConfig: ordersColumns(),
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
        components={{
          expandedComponent: CustomExpandedComponent,
        }}
      />
      {!hidePagination && <TablePagination table={table} className="py-4" />}
    </div>
  );
}
