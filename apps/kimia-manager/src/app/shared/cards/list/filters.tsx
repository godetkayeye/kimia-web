'use client';

import { useState } from 'react'
import { FilterDrawerView } from '@core/components/controlled-table/table-filter'
import StatusField from '@core/components/controlled-table/status-field'
import DateFiled from '@core/components/controlled-table/date-field'
import ToggleColumns from '@core/components/table-utils/toggle-columns'
import { getDateRangeStateValues } from '@core/utils/get-formatted-date'
import { type Table as ReactTableType } from '@tanstack/react-table'
import { PiFunnel, PiMagnifyingGlassBold, PiTrash, PiTrashDuotone } from 'react-icons/pi'
import { Button, Flex, Input } from 'rizzui'
import { CardStatusEnum } from '@core/types/card'

interface TableToolbarProps<T extends Record<string, any>> {
  table: ReactTableType<T>;
}

const statusOptions = [
  { label: 'Active', value: CardStatusEnum.ACTIVE },
  { label: 'Inactive', value: CardStatusEnum.INACTIVE },
  { label: 'Bloquée', value: CardStatusEnum.BLOCKED },
  { label: 'Expirée', value: CardStatusEnum.EXPIRED },
  { label: 'Perdue', value: CardStatusEnum.LOST },
];

export default function Filters<TData extends Record<string, any>>({
  table,
}: TableToolbarProps<TData>) {
  const [openDrawer, setOpenDrawer] = useState(false);
  const isMultipleSelected = table.getSelectedRowModel().rows.length > 1;

  const {
    options: { meta },
  } = table;

  return (
    <Flex align="center" justify="between" className="mb-4">
      <Input
        type="search"
        placeholder="Rechercher par nom ou numéro..."
        value={table.getState().globalFilter ?? ''}
        onClear={() => table.setGlobalFilter('')}
        onChange={(e) => table.setGlobalFilter(e.target.value)}
        inputClassName="h-9"
        clearable={true}
        prefix={<PiMagnifyingGlassBold className="size-4" />}
      />

      <FilterDrawerView
        isOpen={openDrawer}
        drawerTitle="Filtres"
        setOpenDrawer={setOpenDrawer}
      >
        <div className="grid grid-cols-1 gap-6">
          <FilterElements table={table} />
        </div>
      </FilterDrawerView>

      <Flex align="center" gap="3" className="w-auto">
        {isMultipleSelected ? (
          <Button
            color="danger"
            variant="outline"
            className="h-[34px] gap-2 text-sm"
            onClick={() =>
              meta?.handleMultipleDelete &&
              meta.handleMultipleDelete(
                table.getSelectedRowModel().rows.map((r) => r.original.id)
              )
            }
          >
            <PiTrash size={18} />
            Supprimer
          </Button>
        ) : null}

        <Button
          variant={'outline'}
          onClick={() => setOpenDrawer(!openDrawer)}
          className="h-9 pe-3 ps-2.5"
        >
          <PiFunnel className="me-1.5 size-[18px]" strokeWidth={1.7} />
          Filtres
        </Button>

        <ToggleColumns table={table} />
      </Flex>
    </Flex>
  );
}

function FilterElements<T extends Record<string, any>>({
  table,
}: TableToolbarProps<T>) {
  const expiryDate =
    table.getColumn('expiryDate')?.getFilterValue() ?? ([null, null] as any);
  const isFiltered =
    table.getState().globalFilter || table.getState().columnFilters.length > 0;
    
  return (
    <>
      <StatusField
        options={statusOptions}
        value={table.getColumn('status')?.getFilterValue() ?? []}
        onChange={(e) => table.getColumn('status')?.setFilterValue(e)}
        getOptionValue={(option: { value: any }) => option.value}
        getOptionDisplayValue={(option: { label: any }) => option.label}
        displayValue={(selected: string) => {
          const option = statusOptions.find(option => option.value === selected);
          return option ? option.label : selected;
        }}
        dropdownClassName="!z-20 h-auto"
        className={'w-auto'}
        label="Statut"
      />
      
      <DateFiled
        selectsRange
        dateFormat={'dd-MMM-yyyy'}
        className="w-full"
        placeholderText="Sélectionner date d'expiration"
        endDate={getDateRangeStateValues(expiryDate[1])!}
        selected={getDateRangeStateValues(expiryDate[0])}
        startDate={getDateRangeStateValues(expiryDate[0])!}
        onChange={(date) => table.getColumn('expiryDate')?.setFilterValue(date)}
        inputProps={{
          label: "Date d'expiration",
        }}
      />

      {isFiltered && (
        <Button
          size="sm"
          onClick={() => {
            table.resetGlobalFilter();
            table.resetColumnFilters();
          }}
          variant="flat"
          className="h-9 bg-gray-200/70"
        >
          <PiTrashDuotone className="me-1.5 h-[17px] w-[17px]" /> Effacer
        </Button>
      )}
    </>
  );
}