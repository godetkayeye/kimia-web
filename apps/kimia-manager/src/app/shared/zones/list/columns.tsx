'use client';

import { createColumnHelper } from '@tanstack/react-table';
import { useTranslations } from 'next-intl';
import { Checkbox, Text, Badge } from 'rizzui';
import { Zone, ZoneTypeEnum } from '@core/types/zone'
import { routes } from '@core/config/routes';
import AvatarCard from '@core/ui/avatar-card'
import TableRowActionGroup from '@core/components/table-utils/table-row-action-group'

const columnHelper = createColumnHelper<Zone>();

export function getColumns({ handleDeleteRow }: { handleDeleteRow?: (row: Zone) => void }) {
  const t = useTranslations();

  return [
    columnHelper.display({
      id: 'select',
      size: 50,
      header: ({ table }) => (
        <Checkbox
          className="ps-3.5"
          aria-label={t('zone.selectAll')}
          checked={table.getIsAllPageRowsSelected()}
          onChange={() => table.toggleAllPageRowsSelected()}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          className="ps-3.5"
          aria-label={t('zone.selectRow')}
          checked={row.getIsSelected()}
          onChange={() => row.toggleSelected()}
        />
      ),
    }),
    columnHelper.accessor('name', {
      id: 'name',
      size: 250,
      header: t('zone.columns.name'),
      cell: ({ row }) => (
        <AvatarCard
          name={row.original.name}
          description={row.original.description || ''}
          avatarProps={{
            name: row.original.name,
            size: 'lg',
            className: 'rounded-lg',
          }}
         src={row.original?.logo?.contentUrl || ''}
        />
      ),
    }),
    columnHelper.accessor('type', {
      id: 'type',
      size: 150,
      header: t('zone.columns.type'),
      cell: ({ row }) => {
        const type = row.original.type;
        let color = 'bg-gray-500';
        
        switch (type) {
          case ZoneTypeEnum.PHYSICAL:
            color = 'bg-blue-500';
            break;
          case ZoneTypeEnum.ADMINISTRATIVE:
            color = 'bg-purple-500';
            break;
          case ZoneTypeEnum.DELIVERY:
            color = 'bg-green-500';
            break;
          case ZoneTypeEnum.BILLING:
            color = 'bg-yellow-500';
            break;
          case ZoneTypeEnum.STORAGE:
            color = 'bg-orange-500';
            break;
          case ZoneTypeEnum.PRODUCTION:
            color = 'bg-red-500';
            break;
          case ZoneTypeEnum.SERVICE:
            color = 'bg-indigo-500';
            break;
          case ZoneTypeEnum.VIRTUAL:
            color = 'bg-gray-500';
            break;
        }
        
        return (
          <Badge 
            variant="flat" 
            className={`${color} text-white`}
          >
            {t(`zone.types.${type}`)}
          </Badge>
        );
      },
    }),
    columnHelper.accessor('parentZone', {
      id: 'parentZone',
      size: 200,
      header: t('zone.columns.parentZone'),
      cell: ({ row }) => (
        <Text>
          {row.original.parentZone ? row.original.parentZone.name : '-'}
        </Text>
      ),
    }),
    columnHelper.accessor('address', {
      id: 'address',
      size: 200,
      header: t('zone.columns.address'),
      cell: ({ row }) => (
        <Text className="line-clamp-1">
          {row.original.address ? 
            (row.original.address.formattedAddress || 
              `${row.original.address.street}, ${row.original.address.city}`) : 
            '-'}
        </Text>
      ),
    }),
    columnHelper.accessor('isActive', {
      id: 'isActive',
      size: 100,
      header: t('zone.columns.status'),
      cell: ({ row }) => (
        <Badge 
          variant="flat" 
          className={row.original.isActive ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}
        >
          {row.original.isActive ? t('common.active') : t('common.inactive')}
        </Badge>
      ),
    }),
    columnHelper.accessor('id', {
      id: 'actions',
      size: 100,
      header: t('common.actions'),
      enableSorting: false,
      cell: ({
        row,
        table: {
          options: { meta }
        }
      }) => (
        <TableRowActionGroup
          viewUrl={routes.zones.view(row.original.id)}
          editUrl={routes.zones.edit(row.original.id)}
          deletePopoverTitle={t('zone.delete.title')}
          deletePopoverDescription={t('zone.delete.confirmation', {name: row.original.name})}
          onDelete={() => meta?.handleDeleteRow?.(row.original)}
        />
      ),
    }),
  ];
}