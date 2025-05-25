"use client";

import { routes } from "@core/config/routes";
import DeletePopover from "@shared/delete-popover";
import EyeIcon from "@core/components/icons/eye";
import PencilIcon from "@core/components/icons/pencil";
import AvatarCard from "@core/ui/avatar-card";
import { createColumnHelper } from "@tanstack/react-table";
import Link from "next/link";
import { ActionIcon, Badge, Checkbox, Tooltip } from "rizzui";
import React from "react";
import DateCell from "@core/ui/date-cell";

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
        disabled={!row.getCanSelect()}
      />
    ),
  }),

  columnHelper.accessor("name", {
    id: "name",
    size: 250,
    header: 'Catégorie',
    enableSorting: true,
    cell: ({ row }) => (
      <Link href={routes.articles.categories.view(row.original.id)}>
        <AvatarCard
          src={row.original.icon}
          name={row.original.name}
          description={row.original.description || '-'}
          avatarProps={{
            name: row.original.name,
            size: "lg",
            className: "rounded-lg",
          }}
        />
      </Link>
    ),
  }),
  
  columnHelper.accessor('articlesCount', {
    id: "articlesCount",
    size: 100,
    header: 'Articles',
    enableSorting: true,
    cell: ({ row }) => (
      <Badge
        variant="flat"
        color="info"
        className="w-full justify-center"
      >
        {row.original.articlesCount || 0}
      </Badge>
    ),
  }),
  
  columnHelper.accessor('isActive', {
    id: "isActive",
    size: 100,
    header: 'Actif',
    enableSorting: true,
    cell: ({ row }) => (
      <Badge
        variant="flat"
        color={row.original.isActive ? 'success' : 'danger'}
        className="w-full justify-center"
      >
        {row.original.isActive ? 'Oui' : 'Non'}
      </Badge>
    ),
  }),

  columnHelper.accessor('isVisible', {
    id: "isVisible",
    size: 100,
    header: 'Visible',
    enableSorting: true,
    cell: ({ row }) => (
        <Badge
            variant="flat"
            color={row.original.isVisible ? 'success' : 'danger'}
            className="w-full justify-center"
        >
          {row.original.isVisible ? 'Oui' : 'Non'}
        </Badge>
    ),
  }),

  columnHelper.accessor('withCombinations', {
    id: "withCombinations",
    size: 100,
    header: 'Combinaisons',
    enableSorting: true,
    cell: ({ row }) => (
      <Badge
        variant="flat"
        color={row.original.withCombinations ? 'success' : 'danger'}
        className="w-full justify-center"
      >
        {row.original.withCombinations ? 'Oui' : 'Non'}
      </Badge>
    ),
  }),
  
  columnHelper.accessor('createdAt', {
    id: "createdAt",
    size: 150,
    header: 'Date création',
    enableSorting: true,
    cell: ({ row }) => (
      <DateCell dateFormat="DD/MM/YYYY" date={new Date(row.original.createdAt)}/>
    ),
  }),

  columnHelper.display({
    id: "action",
    size: 120,
    cell: ({ row, table: { options: { meta } } }) => (
      <div className="flex items-center justify-end gap-3 pe-4">
        <Tooltip size="sm" content="Voir détails" placement="top" color="invert">
          <Link href={routes.articles.categories.view(row.original.id)}>
            <ActionIcon as="span" size="sm" variant="outline" aria-label="Voir détails">
              <EyeIcon className="h-4 w-4" />
            </ActionIcon>
          </Link>
        </Tooltip>
        <Tooltip size="sm" content="Modifier" placement="top" color="invert">
          <Link href={routes.articles.categories.edit(row.original.id)}>
            <ActionIcon as="span" size="sm" variant="outline" aria-label="Modifier">
              <PencilIcon className="h-4 w-4" />
            </ActionIcon>
          </Link>
        </Tooltip>
        <Tooltip size="sm" content="Supprimer" placement="top" color="invert">
          <DeletePopover
            title={`Supprimer ${row.original.name}`}
            description="Êtes-vous sûr de vouloir supprimer cette catégorie ? Cette action est irréversible."
            onDelete={() => meta?.handleDeleteRow(row.original)}
          >
            <ActionIcon size="sm" variant="outline" color="danger">
              <PencilIcon className="h-4 w-4" />
            </ActionIcon>
          </DeletePopover>
        </Tooltip>
      </div>
    ),
  }),
];