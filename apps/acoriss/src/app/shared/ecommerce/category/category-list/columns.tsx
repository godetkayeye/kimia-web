'use client';

import DeletePopover from '@core/components/delete-popover';
import {routes} from '@/config/routes';
import PencilIcon from '@core/components/icons/pencil';
import {createColumnHelper} from '@tanstack/react-table';
import Image from 'next/image';
import Link from 'next/link';
import {ActionIcon, Avatar, Checkbox, Text, Title, Tooltip} from 'rizzui';
import AvatarCard from "@core/ui/avatar-card.tsx";

const columnHelper = createColumnHelper<any>();

export const categoriesColumns = [
    columnHelper.display({
        id: 'checked',
        size: 50,
        cell: ({row}) => (
            <Checkbox
                aria-label="Select row"
                className="ps-3.5"
                checked={row.getIsSelected()}
                onChange={row.getToggleSelectedHandler()}
            />
        ),
    }),
    columnHelper.display({
        id: 'image',
        size: 100,
        header: 'Image',
        cell: ({row}) => (
            <Avatar
                src={row.original?.thumbnail?.name}
                name={row.original.name}
                size="lg"
                className='rounded-lg'
            />
        ),
    }),
    columnHelper.accessor('name', {
        id: 'name',
        size: 200,
        header: 'Nom',
        cell: ({getValue}) => (
            <Title as="h6" className="!text-sm font-medium">
                {getValue()}
            </Title>
        ),
    }),
    columnHelper.display({
        id: 'description',
        size: 250,
        header: 'Description',
        cell: ({row}) => (
            <Text className="truncate !text-sm">{row.original.description}</Text>
        ),
    }),
    columnHelper.display({
        id: 'action',
        size: 100,
        cell: ({row, table: {options: {meta},},}) => (
            <div className="flex items-center justify-end gap-3 pe-4">
                <Tooltip content={'Edit Category'} placement="top" color="invert">
                    <Link href={routes.eCommerce.editCategory(row.original.id)}>
                        <ActionIcon size="sm" variant="outline">
                            <PencilIcon className="h-4 w-4"/>
                        </ActionIcon>
                    </Link>
                </Tooltip>
                <DeletePopover
                    title={`Delete the category`}
                    description={`Are you sure you want to delete this #${row.original.id} category?`}
                    onDelete={() => meta?.handleDeleteRow?.(row.original)}
                />
            </div>
        ),
    }),
];
