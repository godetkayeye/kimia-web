'use client'

import { createColumnHelper } from '@tanstack/react-table'
import { ActionIcon, Badge, Checkbox, Text } from 'rizzui'
import { PiEyeBold, PiPencilSimpleBold, PiQrCodeBold } from 'react-icons/pi'
import Link from 'next/link'
import { routes } from '@core/config/routes'
import { formatDate } from '@core/utils/format-date'
import DeletePopover from '@core/components/delete-popover'
import { Card, CardStatusEnum } from '@core/types/card'

const columnHelper = createColumnHelper<Card>()

export const cardsListColumns = [
    columnHelper.display({
        id: 'select',
        size: 50,
        header: ({ table }) => (
            <Checkbox
                className="ps-3.5"
                aria-label="Select all rows"
                checked={table.getIsAllPageRowsSelected()}
                onChange={() => table.toggleAllPageRowsSelected()}
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                className="ps-3.5"
                aria-label="Select row"
                checked={row.getIsSelected()}
                onChange={() => row.toggleSelected()}
            />
        )
    }),
    columnHelper.accessor('name', {
        id: 'name',
        size: 200,
        header: 'Nom',
        enableSorting: true,
        cell: ({ row }) => (
            <Link href={routes.cards.view(row.original.id)}>
                <Text className="font-medium text-gray-900 hover:text-primary transition-colors cursor-pointer">
                    {row.original.name}
                </Text>
            </Link>
        )
    }),
    columnHelper.accessor('number', {
        id: 'number',
        size: 150,
        header: 'Numéro',
        enableSorting: true
    }),
    columnHelper.accessor('type.name', {
        id: 'type',
        size: 150,
        header: 'Type',
        enableSorting: true
    }),
    columnHelper.accessor('status', {
        id: 'status',
        size: 120,
        header: 'Statut',
        enableSorting: true,
        cell: ({ row }) => {
            const status = row.original.status
            let color = 'bg-gray-500'
            let label = 'Inconnu'

            switch (status) {
                case CardStatusEnum.ACTIVE:
                    color = 'success'
                    label = 'Active'
                    break
                case CardStatusEnum.INACTIVE:
                    color = 'secondary'
                    label = 'Inactive'
                    break
                case CardStatusEnum.BLOCKED:
                    color = 'danger'
                    label = 'Bloquée'
                    break
                case CardStatusEnum.EXPIRED:
                    color = 'warning'
                    label = 'Expirée'
                    break
                case CardStatusEnum.LOST:
                    color = 'warning'
                    label = 'Perdu'
                    break
            }

            return (
                <Badge variant="flat" color={color as any} className="w-full justify-center">
                    {label}
                </Badge>
            )
        }
    }),
    columnHelper.accessor('expiryAt', {
        id: 'expiryDate',
        size: 150,
        header: 'Date d\'expiration',
        enableSorting: true,
        cell: ({ row }) => row.original.expiryDate ? formatDate(row.original.expiryDate) : 'N/A'
    }),
    columnHelper.display({
        id: 'action',
        size: 120,
        cell: ({
                   row,
                   table: {
                       options: { meta }
                   }
               }) => (
            <div className="flex items-center justify-end gap-3 pe-4">
                <Link href={routes.cards.view(row.original.id)}>
                    <ActionIcon variant="outline" size="sm" title="Voir les détails">
                        <PiEyeBold className="h-4 w-4" />
                    </ActionIcon>
                </Link>
                <Link href={routes.cards.edit(row.original.id)}>
                    <ActionIcon variant="outline" size="sm" title="Modifier">
                        <PiPencilSimpleBold className="h-4 w-4" />
                    </ActionIcon>
                </Link>
                <Link href={routes.cards.generate(row.original.id)}>
                    <ActionIcon variant="outline" size="sm" title="Générer QR Code">
                        <PiQrCodeBold className="h-4 w-4" />
                    </ActionIcon>
                </Link>
                <DeletePopover
                    title="Supprimer la carte"
                    description={`Êtes-vous sûr de vouloir supprimer la carte #${row.original.id} ?`}
                    onDelete={() =>
                        meta?.handleDeleteRow && meta?.handleDeleteRow(row.original)
                    }
                />
            </div>
        )
    })
]