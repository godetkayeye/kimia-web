'use client';

import {getStatusColors} from '@core/components/table-utils/get-status-color';
import TableRowActionGroup from '@core/components/table-utils/table-row-action-group';
import {routes} from '@/config/routes';
import DateCell from '@core/ui/date-cell';
import {createColumnHelper} from '@tanstack/react-table';
import Link from 'next/link';
import {Badge, Checkbox} from 'rizzui';
import {Material} from "@/types";

const columnHelper = createColumnHelper<Material>();

export const shipmentListColumns = [
    columnHelper.display({
        id: 'select',
        size: 50,
        header: ({table}) => (
            <Checkbox
                className="ps-3.5"
                aria-label="Select all Rows"
                checked={table.getIsAllPageRowsSelected()}
                onChange={() => table.toggleAllPageRowsSelected()}
            />
        ),
        cell: ({row}) => (
            <Checkbox
                className="ps-3.5"
                aria-label="Select Row"
                checked={row.getIsSelected()}
                onChange={row.getToggleSelectedHandler()}
            />
        ),
    }),
    columnHelper.accessor('id', {
        id: 'id',
        size: 150,
        header: 'Réf.',
        cell: ({row}) => (
            <Link
                href={routes.materials.view(row.original.id)}
                className="duration-200 hover:text-gray-900 hover:underline"
            >
                {row.original.id}
            </Link>
        ),
    }),
    columnHelper.accessor('name', {
        id: 'name',
        size: 200,
        header: 'Nom',
        cell: ({row}) => row.original.name,
    }),
    columnHelper.accessor('quantity', {
        id: 'quantity',
        size: 200,
        header: 'Quantité',
        cell: ({row}) => row.original.quantity,
    }),
    columnHelper.accessor('unit', {
        id: 'unit',
        size: 220,
        header: 'Unité',
        cell: ({row}) => row.original.unit,
    }),
    columnHelper.accessor('createdAt', {
        id: 'createdAt',
        size: 150,
        header: 'Date',
        cell: ({row}) => <DateCell date={new Date(row.original.createdAt)}/>,
    }),
    columnHelper.accessor('status', {
        id: 'status',
        size: 180,
        header: 'Status',
        cell: ({row}) => (
            <div className="flex items-center gap-1.5">
                <Badge renderAsDot color={getStatusColors(row.original.status)}/>
                {row.original.status}
            </div>
        ),
    }),
    columnHelper.display({
        id: 'actions',
        size: 120,
        cell: ({row, table: {options: {meta}}}) => (
            <TableRowActionGroup
                editUrl={routes.materials.edit(row.original.id)}
                viewUrl={routes.materials.view(row.original.id)}
            />
        ),
    }),
];
