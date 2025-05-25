'use client';

import { Badge, ActionIcon, Tooltip, Checkbox } from 'rizzui';
import { PiPencilSimple } from 'react-icons/pi';
import { createColumnHelper } from '@tanstack/react-table';
import DeletePopover from '@core/components/delete-popover';
import type { Profile } from '@core/types/profile';
import { getBooleanBadge } from "@core/components/table-utils/get-boolean-badge";

const columnHelper = createColumnHelper<Profile>();

const statusColors = {
    true: 'success',
    false: 'danger',
} as const;

export const columns = [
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
        ),
    }),
    columnHelper.accessor('label', {
        id: 'label',
        size: 200,
        header: 'Nom',
        cell: ({ row }) => row.original.label,
    }),
    columnHelper.accessor('permissions', {
        id: 'permissions',
        size: 350,
        header: 'Permissions',
        cell: ({ row }) => (
            <div className="flex flex-wrap gap-2">
                {row.original.permissions?.map((permission, index) => (
                    <Badge key={index} variant="flat">
                        {permission}
                    </Badge>
                ))}
            </div>
        ),
    }),
    columnHelper.accessor('isActive', {
        id: 'isActive',
        size: 120,
        header: 'Statut',
        cell: ({ row }) => (
            getBooleanBadge(row.original.isActive, ['Actif', 'Inactif'])),
        filterFn: (row, id, value) => {
            if (!value || value === 'all') return true;
            return row.original.isActive === (value === 'true');
        },
    }),
    columnHelper.accessor('description', {
        id: 'description',
        size: 300,
        header: 'Description',
        cell: ({ row }) => row.original.description,
    }),
    columnHelper.display({
        id: 'actions',
        size: 100,
        header: 'Actions',
        cell: ({ row }) => (
            <div className="flex items-center gap-2">
                <Tooltip
                    content={'Modifier'}
                    placement="top"
                    color="invert"
                >
                    <ActionIcon
                        variant="outline"
                        onClick={() => console.log('Edit:', row.original.id)}
                    >
                        <PiPencilSimple className="h-4 w-4" />
                    </ActionIcon>
                </Tooltip>
                <DeletePopover
                    title={`Supprimer le profile ${row.original.label}`}
                    description={`Êtes-vous sûr de vouloir supprimer le profile ${row.original.label} ?`}
                    onDelete={() => console.log('Delete:', row.original.id)}
                />
            </div>
        ),
    }),
];