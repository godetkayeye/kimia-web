'use client';

import DeletePopover from '@core/components/delete-popover';
import { getStatusBadge } from '@core/components/table-utils/get-status-badge';
import { getStockStatus } from '@core/components/table-utils/get-stock-status';
import { routes } from '@core/config/routes';
import EyeIcon from '@core/components/icons/eye';
import PencilIcon from '@core/components/icons/pencil';
import AvatarCard from '@core/ui/avatar-card';
import { createColumnHelper } from '@tanstack/react-table';
import Link from 'next/link';
import { ActionIcon, Badge, Checkbox, Flex, Text, Tooltip } from 'rizzui';
import { Article } from "@core/types/article";
import {toCurrency} from "@core/utils/to-currency";
import DateCell from "@core/ui/date-cell";
import React from "../../../../../../../../api/assets/vendor/react/react.index";

const columnHelper = createColumnHelper<Article>();

export const articlesListColumns = [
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
  columnHelper.accessor('name', {
    id: 'name',
    size: 300,
    header: 'Nom',
    enableSorting: true,
    cell: ({ row }) => {
      // Trouver l'image principale
      let images = row.original.images;
      const mainImage = row.original?.image || images && images.length > 0
        ? images.find(img => img.id === row.original.imageId) || images[0]
        : null;
      
      // URL de l'image
      const imageUrl = mainImage?.contentUrl || '';
      
      return (
        <Link href={routes.articles.view(row.original.id)}>
          <AvatarCard
            src={imageUrl}
            name={row.original.name}
            description={row.original.reference || row.original.sku || '-'}
            avatarProps={{
              name: row.original.name,
              size: 'lg',
              className: 'rounded-lg',
            }}
          />
        </Link>
      );
    },
  }),
  columnHelper.accessor('price', {
    id: 'price',
    size: 150,
    header: 'Prix',
    enableSorting: true,
    cell: ({ row }) => {
      const currency = row.original.currency?.code || 'USD';
      const price = row.original.price || 0;
      const isPromote = row.original.isPromote || false;
      const promotePrice = row.original.promotePrice || 0;

      return (
          <div>
            {isPromote && promotePrice > 0 ? (
                <>
                  <Text className="font-medium text-gray-700">
                    {toCurrency(promotePrice, currency)}
                  </Text>
                  <Text className="text-xs text-gray-500 line-through">
                    {toCurrency(price, currency)}
                  </Text>
                </>
            ) : (
                <Text className="font-medium text-gray-700">
                  {toCurrency(price, currency)}
                </Text>
            )}
          </div>
      );
    },
  }),

  columnHelper.accessor('status', {
    id: 'status',
    size: 120,
    header: 'Statut',
    enableSorting: true,
    cell: ({ row }) => getStatusBadge(row.original.status),
  }),

  columnHelper.accessor('quantity', {
    id: 'quantity',
    size: 120,
    header: 'Stock',
    enableSorting: true,
    cell: ({ row }) => {
      const quantity = row.original.quantity || 0;
      const alertQuantity = row.original.alertQuantity || 0;
      
      let color = 'success';
      if (quantity <= 0) {
        color = 'danger';
      } else if (quantity <= alertQuantity) {
        color = 'warning';
      }
      
      return (
        <Badge variant="flat" color={color as any} className="w-full justify-center">
          {quantity}
        </Badge>
      );
    },
  }),

  columnHelper.accessor('categories', {
    id: 'categories',
    size: 150,
    header: 'Catégories',
    enableSorting: true,
    cell: ({ row }) => {
      const categories = row.original.categories || [];
      if (categories.length === 0) {
        return <Text className="text-sm text-gray-500">Non catégorisé</Text>;
      }

      return (
          <Flex gap="1">
            {categories.slice(0, 2).map((category, index) => (
                <Badge key={index} variant="flat" color="info">
                  {category.name}
                </Badge>
            ))}
            {categories.length > 2 && (
                <Text className="text-xs text-gray-500">+{categories.length - 2} autres</Text>
            )}
          </Flex>
      );
    },
  }),

  columnHelper.accessor('createdAt', {
    id: "createdAt",
    size: 150,
    header: "Date d'ajout",
    enableSorting: true,
    cell: ({ row }) => row.original.createdAt ?
        <DateCell dateFormat="DD/MM/YYYY" date={new Date(row.original.createdAt)}/> : null,
  }),

  columnHelper.display({
    id: 'action',
    size: 120,
    cell: ({
      row,
      table: {
        options: { meta },
      },
    }) => (
      <Flex align="center" justify="end" gap="3" className="pe-4">
        <Tooltip
          size="sm"
          content={'Modifier l\'article'}
          placement="top"
          color="invert"
        >
          <Link href={routes.articles.edit(row.original.id)}>
            <ActionIcon
              as="span"
              size="sm"
              variant="outline"
              aria-label={'Modifier l\'article'}
            >
              <PencilIcon className="h-4 w-4" />
            </ActionIcon>
          </Link>
        </Tooltip>
        <Tooltip
          size="sm"
          content={'Voir l\'article'}
          placement="top"
          color="invert"
        >
          <Link href={routes.articles.view(row.original.id)}>
            <ActionIcon
              as="span"
              size="sm"
              variant="outline"
              aria-label={'Voir l\'article'}
            >
              <EyeIcon className="h-4 w-4" />
            </ActionIcon>
          </Link>
        </Tooltip>
        <DeletePopover
          title={`Supprimer l'article`}
          description={`Êtes-vous sûr de vouloir supprimer l'article #${row.original.id} ?`}
          onDelete={() =>
            meta?.handleDeleteRow && meta?.handleDeleteRow(row.original)
          }
        />
      </Flex>
    ),
  }),
];
