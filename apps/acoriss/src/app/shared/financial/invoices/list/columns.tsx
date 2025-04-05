'use client';

import { routes } from '@/config/routes';
import AvatarCard from '@core/ui/avatar-card';
import DateCell from '@core/ui/date-cell';
import { createColumnHelper } from '@tanstack/react-table';
import { Badge, Checkbox, Text } from 'rizzui';
import TableRowActionGroup from '@core/components/table-utils/table-row-action-group';
import {Invoice} from "@/types/invoice.ts";
import {toCurrency} from "@/utils/to-currency.ts";


const columnHelper = createColumnHelper<Invoice>();

export const invoiceListColumns = [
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
  columnHelper.accessor('box', {
    id: 'box',
    size: 250,
    header: 'Facture',
    enableSorting: false,
    cell: ({ row }) => (
      <AvatarCard
        src={row.original.box?.avatar}
        name={row.original.reference}
        description={row.original.box ? row.original.box.name : '-'}
        avatarProps={{
          name: row.original.reference,
          size: 'lg',
          className: 'rounded-lg',
        }}
      />
    ),
  }),
  columnHelper.accessor('amount', {
    id: 'amount',
    size: 150,
    header: 'Montant total',
    cell: ({ row }) => (
      <Text className="text-left font-medium">
        {toCurrency(row.original.amount, row.original.currency.code)}
      </Text>
    ),
  }),
  columnHelper.accessor('status', {
    id: 'status',
    size: 150,
    header: 'Statut',
    cell: ({ row }) => {
      const status = row.original.status.toLowerCase();
      return (
        <Badge 
          color={
            status === 'validated' ? 'success' :
            status === 'cancelled' ? 'danger' :
            status === 'draft' ? 'secondary' :
            status === 'paid' ? 'success' :
            'warning'
          }
        >
          {status === 'validated' ? 'Validée' :
           status === 'cancelled' ? 'Annulée' :
           status === 'draft' ? 'Brouillon' :
           status === 'paid' ? 'Payé' :
           'En attente'}
        </Badge>
      );
    },
  }),
  columnHelper.accessor('client', {
    id: 'client',
    size: 250,
    header: 'Client',
    enableSorting: false,
    cell: ({ row }) => (
        <AvatarCard
            src={row.original.client?.avatar}
            name={row.original.client ? row.original.client.name : row.original.clientName}
            description={row.original.client ? row.original.client.email : row.original.clientEmail ? row.original.clientEmail : '-'}
            avatarProps={{
              name: row.original.client ? row.original.client.name : row.original.clientName,
              size: 'lg',
              className: 'rounded-lg',
            }}
        />
    ),
  }),
  columnHelper.accessor('createdAt', {
    id: 'createdAt',
    size: 150,
    header: 'Date création',
    cell: ({ row }) => <DateCell date={new Date(row.original.createdAt)} />,
  }),
  columnHelper.display({
    id: 'actions',
    size: 120,
    cell: ({ row, table }) => (
      <TableRowActionGroup
        table={table}
        onEdit={routes.financial.invoices.edit(row.original.id)}
        viewUrl={routes.financial.invoices.details(row.original.id)} // Pass a valid URL string
        deleteModalTitle="Supprimer la facture"
        deleteModalDescription="Êtes-vous sûr de vouloir supprimer cette facture ?"
      />
    ),
  }),
];
