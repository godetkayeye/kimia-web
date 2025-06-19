'use client'

import { routes } from '@core/config/routes'
import TableRowActionGroup from '@core/components/table-utils/table-row-action-group'
import DateCell from '@core/ui/date-cell'
import { createColumnHelper } from '@tanstack/react-table'
import { PiCaretDownBold, PiCaretUpBold } from 'react-icons/pi'
import { ActionIcon, Text, Badge } from 'rizzui'
import { Order, OrderStatusEnum } from '@core/types/order'
import { toCurrency } from '@core/utils/to-currency'
import Link from 'next/link'
import { useTranslations } from 'next-intl'

const columnHelper = createColumnHelper<Order>()

export const ordersColumns = (expanded: boolean = true) => {
    const t = useTranslations()
    // @ts-ignore
    const columns = [
        columnHelper.display({
            id: 'reference',
            size: 120,
            header: t('order.columns.reference'),
            cell: ({ row }) =>
                <Link
                    href={routes.orders.view(row.original.id)}
                    className="font-medium"
                >
                    #{row.original.reference}
                </Link>
        }),
        columnHelper.accessor('amount', {
            id: 'amount',
            size: 150,
            header: t('order.columns.amount'),
            cell: ({ row }) => {
                const currency = row.original.currency?.code
                return (
                    <Text className="font-medium text-gray-700">
                        {toCurrency(row.original.amount, currency)}
                    </Text>
                )
            }
        }),
        columnHelper.accessor('status', {
            id: 'status',
            size: 140,
            header: t('order.columns.status'),
            enableSorting: false,
            cell: ({ row }) => {
                const status = row.original.status
                let color: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info'

                switch (status) {
                    case OrderStatusEnum.WAITING:
                        color = 'warning'
                        break
                    case OrderStatusEnum.VALIDATED:
                        color = 'info'
                        break
                    case OrderStatusEnum.PROCESSING:
                        color = 'info'
                        break
                    case OrderStatusEnum.COMPLETED:
                        color = 'success'
                        break
                    case OrderStatusEnum.DELIVERED:
                        color = 'success'
                        break
                    case OrderStatusEnum.CANCELLED:
                        color = 'danger'
                        break
                    case OrderStatusEnum.REJECTED:
                        color = 'danger'
                        break
                    default:
                        color = 'secondary'
                }

                return (
                    <Badge
                        variant="flat"
                        color={color}
                        className="capitalize"
                    >
                        {t(`order.status.${status.toLowerCase()}`)}
                    </Badge>
                )
            }
        }),
        columnHelper.display({
            id: 'isPaid',
            size: 100,
            header: t('order.columns.paid'),
            cell: ({ row }) => (
                <Badge
                    variant="flat"
                    color={row.original.isPaid ? 'success' : 'warning'}
                >
                    {row.original.isPaid ? t('common.text-yes') : t('common.text-no')}
                </Badge>
            )
        }),
        columnHelper.display({
            id: 'department',
            size: 150,
            header: t('order.columns.department'),
            cell: ({ row }) => (
                <Text className="text-gray-700">
                    {row.original.department?.name || '-'}
                </Text>
            )
        }),
        columnHelper.display({
            id: 'bookedDepartment',
            size: 150,
            header: t('order.columns.location'),
            cell: ({ row }) => (
                <Text className="text-gray-700">
                    {row.original.bookedDepartment?.name || '-'}
                </Text>
            )
        }),
        columnHelper.display({
            id: 'client',
            size: 150,
            header: t('order.columns.client'),
            cell: ({ row }) => (
                <Text className="text-gray-700">
                    {row.original.client?.fullName || t('order.anonymousClient')}
                </Text>
            )
        }),
        columnHelper.accessor('createdAt', {
            id: 'createdAt',
            size: 200,
            header: t('order.columns.createdAt'),
            cell: ({ row }) => <DateCell date={new Date(row.original.createdAt)} />
        }),
        columnHelper.display({
            header: '',
            id: 'action',
            size: 130,
            cell: (
                {
                    row,
                    table: {
                        options: { meta }
                    }
                }) =>
                <TableRowActionGroup
                    viewUrl={routes.orders.view(row.original.id)}
                    editUrl={routes.orders.edit(row.original.id)}
                    deletePopoverTitle={t('order.delete.title')}
                    deletePopoverDescription={t('order.delete.confirmation', { reference: row.original.reference })}
                    onDelete={() => meta?.handleDeleteRow?.(row.original)}
                />
        })
    ]

    return expanded ? [expandedOrdersColumns, ...columns] : columns
}

const expandedOrdersColumns = columnHelper.display({
    id: 'expandedHandler',
    size: 60,
    cell: ({ row }) => (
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
                        <PiCaretUpBold className="size-3.5" />
                    ) : (
                        <PiCaretDownBold className="size-3.5" />
                    )}
                </ActionIcon>
            )}
        </>
    )
})
