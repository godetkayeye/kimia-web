'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Table } from '@tanstack/react-table';
import { Input, Select, Button, Flex } from 'rizzui';
import { PiFunnel, PiMagnifyingGlassBold } from 'react-icons/pi';
import { ZoneTypeEnum } from '@core/types/zone'
import { FilterDrawerView } from '@shared/controlled-table/table-filter'
import { ToggleColumns } from '@shared/table'
import cn from '@core/utils/class-names'

interface FiltersProps {
  table: Table<any>;
}

function FilterElements({ table }: FiltersProps) {
  const t = useTranslations();
  const [searchTerm, setSearchTerm] = useState('');
  const [zoneType, setZoneType] = useState('all');
  const [status, setStatus] = useState('all');

  // Options pour le filtre de type de zone
  const zoneTypeOptions = [
    { value: 'all', label: t('common.all') },
    ...Object.values(ZoneTypeEnum).map(type => ({
      value: type,
      label: t(`zone.types.${type}`)
    }))
  ];

  // Options pour le filtre de statut
  const statusOptions = [
    { value: 'all', label: t('common.all') },
    { value: 'active', label: t('common.active') },
    { value: 'inactive', label: t('common.inactive') }
  ];

  // Appliquer le filtre de recherche
  useEffect(() => {
    table.getColumn('name')?.setFilterValue(searchTerm);
  }, [searchTerm, table]);

  // Appliquer le filtre de type de zone
  useEffect(() => {
    if (zoneType === 'all') {
      table.getColumn('type')?.setFilterValue(undefined);
    } else {
      table.getColumn('type')?.setFilterValue(zoneType);
    }
  }, [zoneType, table]);

  // Appliquer le filtre de statut
  useEffect(() => {
    if (status === 'all') {
      table.getColumn('isActive')?.setFilterValue(undefined);
    } else {
      table.getColumn('isActive')?.setFilterValue(status === 'active');
    }
  }, [status, table]);

  return (
    <>
      <div className="flex flex-col gap-3 @lg:flex-row">
        <Input
          placeholder={t('zone.filters.searchPlaceholder')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          prefix={<PiMagnifyingGlassBold className="h-4 w-4" />}
          className="w-full @lg:w-[280px]"
        />
        <Select
          placeholder={t('zone.filters.typePlaceholder')}
          options={zoneTypeOptions}
          value={zoneType}
          onChange={(e) => setZoneType(e as string)}
          className="w-full @lg:w-[180px]"
        />
        <Select
          placeholder={t('zone.filters.statusPlaceholder')}
          options={statusOptions}
          value={status}
          onChange={(e) => setStatus(e as string)}
          className="w-full @lg:w-[180px]"
        />
      </div>
    </>
  );
}

export default function Filters({ table }: FiltersProps) {
  const t = useTranslations();
  const [showFilters, setShowFilters] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(false);
  const isLarge = true; // Remplacer par un hook useMedia si nécessaire

  return (
    <Flex
      justify="between"
      align="center"
      className="flex-col gap-4 @lg:flex-row"
    >
      {showFilters && isLarge && (
        <div className="w-full">
          <FilterElements table={table} />
        </div>
      )}

      {!isLarge && (
        <FilterDrawerView
          isOpen={openDrawer}
          setOpenDrawer={setOpenDrawer}
          drawerTitle={t('zone.filters.title')}
        >
          <div className="grid grid-cols-1 gap-6">
            <FilterElements table={table} />
          </div>
        </FilterDrawerView>
      )}

      <Flex align="center" justify="end" gap="3" className="w-auto shrink-0">
        <Button
          {...(!isLarge
            ? {
                onClick: () => {
                  setOpenDrawer(() => !openDrawer);
                },
              }
            : { onClick: () => setShowFilters(() => !showFilters) })}
          variant={'outline'}
          className={cn(
            'h-9 pe-3 ps-2.5',
            isLarge && showFilters && 'border-dashed border-gray-700'
          )}
        >
          <PiFunnel className="me-1.5 h-[18px] w-[18px]" strokeWidth={1.7} />
          {isLarge && showFilters ? t('common.hideFilters') : t('common.filters')}
        </Button>
      </Flex>
    </Flex>
  );
}