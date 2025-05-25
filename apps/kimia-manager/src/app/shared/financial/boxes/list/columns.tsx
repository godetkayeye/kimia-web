"use client";

import { routes } from "@/config/routes.ts";
import { toCurrency } from "@/utils/to-currency";
import DeletePopover from "@/components/delete-popover.tsx";
import EyeIcon from "@/components/icons/eye.tsx";
import PencilIcon from "@/components/icons/pencil.tsx";
import { getBooleanBadge } from "@/components/table-utils/get-boolean-badge.tsx";
import AvatarCard from "@/ui/avatar-card.tsx";
import { createColumnHelper } from "@tanstack/react-table";
import Link from "next/link";
import { ActionIcon, Checkbox, Flex, Text, Tooltip } from "rizzui";

const columnHelper = createColumnHelper<any>();

export const columns = [
  columnHelper.display({
    id: "select",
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
  columnHelper.accessor("name", {
    id: "name",
    size: 300,
    header: "Caisse",
    enableSorting: false,
    cell: ({ row }) => (
      <AvatarCard
        src={row.original?.logo?.contentUrl || ''}
        name={row.original.name}
        description={row.original.description}
        avatarProps={{
          name: row.original.name,
          size: "lg",
          className: "rounded-lg",
        }}
      />
    ),
  }),
  columnHelper.accessor("balance", {
    id: "balance",
    size: 250,
    header: "Solde",
    cell: ({ row }) => {
      const entries = Object.entries(row.original.balance);
      const totalEntries = entries.length;
      const displayEntries = entries.slice(0, 2);

      if (totalEntries === 0) {
        return (
            <Flex className="rounded-lg border border-gray-200 px-3 py-2">
              <Text className="font-medium text-gray-700">
                Pas de solde
              </Text>
            </Flex>
        );
      }
      return <Flex className={"flex-col"} gap={"1"}>
        {displayEntries.map(([currency, amount], index) => (
            <Text key={currency} className="font-medium text-gray-700">
              {toCurrency(amount as number, currency)}
            </Text>
        ))}
        {totalEntries > 2 && (
            <>
              <Text className="text-gray-500">•</Text>
              <Text className="font-medium text-gray-500">
                +{totalEntries - 2}
              </Text>
            </>
        )}
      </Flex>
    },
  }),
  columnHelper.accessor("isActive", {
    id: "isActive",
    size: 120,
    header: "Etat",
    enableSorting: false,
    cell: ({ row }) => getBooleanBadge(row.original.isActive, ['Actif', 'Inactif']),
  }),
  columnHelper.accessor("type", {
    id: "type",
    size: 150,
    header: "Type",
    cell: ({ row }) => (
      <Text className="font-medium text-gray-700">
        {row.original.type}
      </Text>
    ),
  }),
  columnHelper.display({
    id: "action",
    size: 120,
    cell: ({ row, table: { options: { meta } } }) => (
      <Flex align="center" justify="end" gap="3" className="pe-4">
        <Tooltip size="sm" content="Voir détails" placement="top" color="invert">
          <Link href={routes.financial.boxes.view(row.original.id)}>
            <ActionIcon as="span" size="sm" variant="outline" aria-label="Voir détails">
              <EyeIcon className="h-4 w-4" />
            </ActionIcon>
          </Link>
        </Tooltip>
        <Tooltip size="sm" content="Modifier" placement="top" color="invert">
          <Link href={routes.financial.boxes.edit(row.original.id)}>
            <ActionIcon as="span" size="sm" variant="outline" aria-label="Modifier">
              <PencilIcon className="h-4 w-4" />
            </ActionIcon>
          </Link>
        </Tooltip>
        <DeletePopover
          title="Supprimer la caisse"
          description={`Êtes-vous sûr de vouloir supprimer la caisse #${row.original.name} ?`}
          onDelete={() => meta?.handleDeleteRow && meta?.handleDeleteRow(row.original)}
        />
      </Flex>
    ),
  }),
];

