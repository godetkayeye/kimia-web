"use client";

import {routes} from "@core/config/routes";
import DeletePopover from "@core/components/delete-popover";
import EyeIcon from "@core/components/icons/eye";
import PencilIcon from "@core/components/icons/pencil";
import AvatarCard from "@core/ui/avatar-card";
import {createColumnHelper} from "@tanstack/react-table";
import Link from "next/link";
import {ActionIcon, Avatar, Badge, Checkbox, Flex, Text, Tooltip} from "rizzui";
import dayjs from "dayjs";
import React from "react";
import DateCell from "@core/ui/date-cell";

const columnHelper = createColumnHelper<any>();

export const columns = [
    columnHelper.display({
        id: "select",
        size: 50,
        header: ({table}) => (
            <Checkbox
                className="ps-3.5"
                aria-label="Select all rows"
                checked={table.getIsAllPageRowsSelected()}
                onChange={() => table.toggleAllPageRowsSelected()}
            />
        ),
        cell: ({row}) => (
            <Checkbox
                className="ps-3.5"
                aria-label="Select row"
                checked={row.getIsSelected()}
                onChange={() => row.toggleSelected()}
                disabled={!row.getCanSelect()}
            />
        ),
    }),

    columnHelper.accessor("name", {
        id: "name",
        size: 200,
        header: 'Nom complet',
        enableSorting: true,
        cell: ({row}) => (
            <Link href={routes.members.view(row.original.id)}>
                <AvatarCard
                    src={row.original?.photo?.contentUrl}
                    name={row.original.user.fullName}
                    description={row.original.user.email}
                    avatarProps={{
                        name: row.original.user.fullName,
                        size: "lg",
                        className: "rounded-lg",
                    }}
                />
            </Link>
        ),
    }),
    columnHelper.accessor('profile.label', {
        id: "profile.label",
        size: 200,
        header: 'Profile',
        enableSorting: true,
        cell: ({row}) => (
            row.original.profile ? (
                <Text>{row.original.profile.label}</Text>
            ) : (
                <Text className="text-gray-500">Pas de profile</Text>
            )
        ),
    }),
    columnHelper.accessor('status', {
        id: "status",
        size: 100,
        header: 'Statut',
        enableSorting: true,
        cell: ({row}) => {
            const status = row.original.status;
            return (
                <Badge
                    color={status === 'A' ? 'success' : status === 'S' ? 'warning' : 'danger'}
                    className="capitalize"
                >
                    {status === 'A' ? 'Actif' : status === 'S' ? 'Suspendu' : 'Inactif'}
                </Badge>
            );
        },
    }),
    columnHelper.accessor('createdAt', {
        id: "createdAt",
        size: 200,
        header: 'Date création',
        enableSorting: true,
        cell: ({row}) => <DateCell dateFormat="DD/MM/YYYY" date={new Date(row.original.createdAt)}/>
    }),
    columnHelper.display({
        id: "action",
        size: 120,
        cell: ({row, table: {options: {meta}}}) => (
            <Flex align="center" justify="end" gap="3" className="pe-4">
                <Tooltip size="sm" content="Voir détails" placement="top" color="invert">
                    <Link href={routes.members.view(row.original.id)}>
                        <ActionIcon as="span" size="sm" variant="outline" aria-label="Voir détails">
                            <EyeIcon className="h-4 w-4"/>
                        </ActionIcon>
                    </Link>
                </Tooltip>
                <Tooltip size="sm" content="Modifier" placement="top" color="invert">
                    <Link href={routes.members.edit(row.original.id)}>
                        <ActionIcon as="span" size="sm" variant="outline" aria-label="Modifier">
                            <PencilIcon className="h-4 w-4"/>
                        </ActionIcon>
                    </Link>
                </Tooltip>
                <Tooltip size="sm" content="Supprimer" placement="top" color="invert">
                    <DeletePopover
                        title={`Supprimer ${row.original.user.fullName}`}
                        description={`Êtes-vous sûr de vouloir supprimer le membre ${row.original.user.fullName} ?`}
                        onDelete={() => meta?.handleDeleteRow && meta?.handleDeleteRow(row.original)}
                    />
                </Tooltip>
            </Flex>
        ),
    }),
];
