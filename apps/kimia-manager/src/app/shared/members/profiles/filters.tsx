import { useState, useEffect } from 'react';
import { Flex, Input } from 'rizzui';
import StatusField from '@core/components/controlled-table/status-field';
import ToggleColumns from '@core/components/table-utils/toggle-columns';
import {useDebounce} from "@core/hooks/use-debounce";

const statusOptions = [
    { label: 'Tous', value: 'all' },
    { label: 'Actif', value: 'true' },
    { label: 'Inactif', value: 'false' }
];

export default function Filters<TData extends Record<string, any>>({
    table
}) {
    const [searchTerm, setSearchTerm] = useState('');
    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    useEffect(() => {
        table.setGlobalFilter(debouncedSearchTerm);
    }, [debouncedSearchTerm, table]);

    return (
        <Flex align="center" justify="between" className="mb-4">
            <Flex align="center" gap="3">
                <Input
                    type="search"
                    placeholder="Rechercher par nom..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    inputClassName="h-9"
                    clearable={true}
                    onClear={() => setSearchTerm('')}
                />
                <StatusField
                    options={statusOptions}
                    value={table.getColumn('isActive')?.getFilterValue() ?? 'all'}
                    onChange={(value) => {
                        if (value === 'all') {
                            table.getColumn('isActive')?.setFilterValue('');
                        } else {
                            table.getColumn('isActive')?.setFilterValue(value);
                        }
                    }}
                    className="w-[150px]"
                />
            </Flex>

            <ToggleColumns table={table} />
        </Flex>
    );
}