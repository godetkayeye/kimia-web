'use client';

import ToggleColumns from '@core/components/table-utils/toggle-columns';
import {type Table} from '@tanstack/react-table';
import {PiMagnifyingGlassBold} from 'react-icons/pi';
import {Button, Flex, Input, Select} from 'rizzui';
import {useState} from 'react';
import {useDebounce} from '@core/hooks/use-debounce';

interface TableToolbarProps<T extends Record<string, any>> {
    table: Table<T>;
}

const statusOptions = [
    {value: 'all', label: 'Tous les statuts'},
    {value: 'invited', label: "En attente d'acceptation"},
    {value: 'accepted', label: 'Acceptées'},
    {value: 'expired', label: "Expirées"},
    {value: 'declined', label: 'Rejetées'},
    {value: 'canceled', label: "Annulées"},
];

export default function Filters<TData extends Record<string, any>>({
    table,
}: TableToolbarProps<TData>) {
    const [status, setStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    const handleStatusChange = (value: string) => {
        setStatus(value);
        if (value === 'all') {
            table.getColumn('status')?.setFilterValue('');
        } else {
            table.getColumn('status')?.setFilterValue(value);
        }
    };

    const handleSearch = (value: string) => {
        setSearchTerm(value);
        table.setGlobalFilter(debouncedSearchTerm);
    };

    const handleReset = () => {
        setStatus('all');
        setSearchTerm('');
        table.resetColumnFilters();
        table.resetGlobalFilter();
    };

    return (
        <Flex align="center" justify="between" className="mb-6 gap-4">
            <Flex align="center" className="gap-3">
                <Input
                    type="search"
                    placeholder="Rechercher..."
                    value={searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    prefix={<PiMagnifyingGlassBold className="h-4 w-4"/>}
                    clearable={true}
                    onClear={() => handleSearch('')}
                />
                <Select
                    options={statusOptions}
                    value={status}
                    onChange={handleStatusChange}
                    className="w-44"
                    placeholder="Filtrer par statut"
                />
            </Flex>
            <Flex align="center" className="gap-3">
                <Button
                    variant="outline"
                    onClick={handleReset}
                    className="h-8 px-3 py-0 text-sm"
                >
                    Réinitialiser les filtres
                </Button>
                <ToggleColumns table={table}/>
            </Flex>
        </Flex>
    );
}