'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Input, Button } from 'rizzui';
import { PiMagnifyingGlassBold, PiSliders } from 'react-icons/pi';
import cn from '@core/utils/class-names';
import FilterDropdown from '@/app/shared/filter-dropdown';

export default function Filters({ table }: { table: any }) {
  const t = useTranslations('common');
  const [searchTerm, setSearchTerm] = useState('');
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const handleSearch = () => {
    table.setGlobalFilter(searchTerm);
  };

  const handleReset = () => {
    setSearchTerm('');
    table.resetGlobalFilter();
  };

  return (
    <div className="flex flex-col gap-4 @container sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-xs">
        <Input
          type="search"
          placeholder={t('placeholder-search')}
          value={searchTerm}
          onClear={() => {
            setSearchTerm('');
            table.resetGlobalFilter();
          }}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          inputClassName="ps-10"
          clearable
        />
        <PiMagnifyingGlassBold className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button
          variant="outline"
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
          className="flex w-full items-center gap-1 sm:w-auto"
        >
          <PiSliders className="h-4 w-4" />
          {t('button-filter')}
        </Button>
        
        <div className={cn('grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3', !isFiltersOpen && 'hidden')}>
          <FilterDropdown
            title="Visibilité"
            options={[
              { label: 'Visible', value: 'visible' },
              { label: 'Non visible', value: 'hidden' },
            ]}
            onChange={(value) => {
              if (value === 'visible') {
                table.getColumn('isVisible')?.setFilterValue(true);
              } else if (value === 'hidden') {
                table.getColumn('isVisible')?.setFilterValue(false);
              } else {
                table.getColumn('isVisible')?.setFilterValue(undefined);
              }
            }}
          />
          
          <FilterDropdown
            title="Statut"
            options={[
              { label: 'Actif', value: 'active' },
              { label: 'Inactif', value: 'inactive' },
            ]}
            onChange={(value) => {
              if (value === 'active') {
                table.getColumn('isActive')?.setFilterValue(true);
              } else if (value === 'inactive') {
                table.getColumn('isActive')?.setFilterValue(false);
              } else {
                table.getColumn('isActive')?.setFilterValue(undefined);
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}