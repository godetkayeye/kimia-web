"use client";

import {routes} from "@/config/routes.ts";
import DeletePopover from "@core/components/delete-popover.tsx";
import EyeIcon from "@core/components/icons/eye.tsx";
import AvatarCard from "@core/ui/avatar-card.tsx";
import {createColumnHelper} from "@tanstack/react-table";
import Link from "next/link";
import {ActionIcon, Badge, Checkbox, Flex, Text, Tooltip} from "rizzui";
import {BoxOperation} from "@/types";
import {toCurrency} from "@core/utils/to-currency";
import {BoxOperationType} from "@/config/enums";
import cn from "@/utils/class-names";
import dayjs from "dayjs";

const columnHelper = createColumnHelper<BoxOperation>();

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
            />
        ),
    }),
    columnHelper.accessor("box", {
        id: "box",
        size: 200,
        header: "Caisse",
        cell: ({row}) => (
            <AvatarCard
                src={row.original.box.logo?.name}
                name={row.original.box.name}
                description={row.original.box.description}
                avatarProps={{
                    name: row.original.box.name,
                    size: "lg",
                    className: "rounded-lg",
                }}
            />
        ),
    }),
    columnHelper.accessor("type", {
        id: "type",
        size: 100,
        header: "Type",
        cell: ({row}) => {
            const typeLabels = {
                [BoxOperationType.DEPOSIT]: 'Dépôt',
                [BoxOperationType.WITHDRAWAL]: 'Retrait',
                [BoxOperationType.TRANSFERT]: 'Transfert',
                [BoxOperationType.ADJUSTMENT]: 'Ajustement',
            };
            return (
                <Badge
                    className={cn(
                        row.original.type === BoxOperationType.DEPOSIT ? 'bg-green-100 text-green-800' :
                            row.original.type === BoxOperationType.WITHDRAWAL ? 'bg-red-100 text-red-800' :
                                'bg-blue-100 text-blue-800'
                    )}
                >
                    {typeLabels[row.original.type]}
                </Badge>
            );
        },
    }),
    columnHelper.accessor("amount", {
        id: "amount",
        size: 150,
        header: "Montant",
        cell: ({row}) => (
            <Text className="font-medium text-gray-700">
                {toCurrency(row.original.amount, row.original.currency.code)}
            </Text>
        ),
    }),
    columnHelper.accessor("reference", {
        id: "reference",
        size: 200,
        header: "Référence",
        cell: ({row}) => (
            <Text className="font-medium text-gray-700">
                {row.original.id}
            </Text>
        ),
    }),
    columnHelper.accessor("createdBy", {
        id: "createdBy",
        size: 150,
        header: "Opérateur/*  */",
        cell: ({row}) => (
            <Text className="font-medium text-gray-700">
                {row.original.createdBy.user?.fullName}
            </Text>
        ),
    }),
    columnHelper.accessor("createdAt", {
        id: "createdAt",
        size: 100,
        header: "Date",
        cell: ({row}) => (
            <div>
                <Text className="mb-1 text-sm text-gray-700">
                    {dayjs(row.original.createdAt).format('DD/MM/YYYY')}
                </Text>
                <Text className="text-xs text-gray-500">
                    {dayjs(row.original.createdAt).format('HH:mm')}
                </Text>
            </div>
        ),
    }),
    columnHelper.display({
        id: "action",
        size: 120,
        cell: ({row}) => (
            <Flex align="center" justify="end" gap="3" className="pe-4">
                <Tooltip size="sm" content="Voir les détails" placement="top" color="invert">
                    <Link href={routes.financial.boxes.operation.view(row.original.id)}>
                        <ActionIcon as="span" size="sm" variant="outline">
                            <EyeIcon className="h-4 w-4"/>
                        </ActionIcon>
                    </Link>
                </Tooltip>
            </Flex>
        ),
    }),
];
