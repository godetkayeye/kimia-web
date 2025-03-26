'use client';

import {routes} from '@/config/routes';
import TableRowActionGroup from '@core/components/table-utils/table-row-action-group';
import TableAvatar from '@core/ui/avatar-card';
import DateCell from '@core/ui/date-cell';
import {createColumnHelper} from '@tanstack/react-table';
import {PiCaretDownBold, PiCaretUpBold} from 'react-icons/pi';
import {ActionIcon, Text} from 'rizzui';
import {getStatusBadge} from "@shared//order/get-status-badge.tsx";

const columnHelper = createColumnHelper<any>();

export const ordersColumns = (expanded: boolean = true) => {
    const columns = [
        columnHelper.display({
            id: 'id',
            size: 120,
            header: 'Réf.',
            cell: ({row}) => <>#{row.original.reference}</>,
        }),
        /*columnHelper.accessor('name', {
            id: 'customer',
            size: 300,
            header: 'Customer',
            enableSorting: false,
            cell: ({row}) => (
                <TableAvatar
                    src={row.original.avatar}
                    name={row.original.name}
                    description={row.original.email.toLowerCase()}
                />
            ),
        }),*/
        columnHelper.display({
            id: 'items',
            size: 150,
            header: 'Items',
            cell: ({row}) => (
                <Text className="font-medium text-gray-700">{row.original.items.length}</Text>
            ),
        }),
        columnHelper.accessor('amount', {
            id: 'amount',
            size: 150,
            header: 'Prix',
            cell: ({row}) => (
                <Text className="font-medium text-gray-700">{row.original.amount} {row.original.currency.symbol}</Text>
            ),
        }),
        columnHelper.accessor('createdAt', {
            id: 'createdAt',
            size: 200,
            header: 'Date de création',
            cell: ({row}) => <DateCell date={new Date(row.original.createdAt)}/>,
        }),
        columnHelper.accessor('status', {
            id: 'status',
            size: 140,
            header: 'Status',
            enableSorting: false,
            cell: ({row}) => getStatusBadge(row.original.status),
        }),
        columnHelper.display({
            id: 'action',
            size: 130,
            cell: ({row, table: {options: {meta},},}) => (
                <TableRowActionGroup
                    editUrl={routes.orders.edit(row.original.id)}
                    viewUrl={routes.orders.view(row.original.id)}
                />
            ),
        }),
    ];

    return expanded ? [expandedOrdersColumns, ...columns] : columns;
};

const expandedOrdersColumns = columnHelper.display({
    id: 'expandedHandler',
    size: 60,
    cell: ({row}) => (
        <>
            {row.getCanExpand() && (
                <ActionIcon
                    size="sm"
                    rounded="full"
                    aria-label="Expand row"
                    className="ms-2"
                    variant={row.getIsExpanded() ? 'solid' : 'outline'}
                    onClick={row.getToggleExpandedHandler()}
                >
                    {row.getIsExpanded() ? (
                        <PiCaretUpBold className="size-3.5"/>
                    ) : (
                        <PiCaretDownBold className="size-3.5"/>
                    )}
                </ActionIcon>
            )}
        </>
    ),
});
