'use client';

import {Input, Select} from 'rizzui';
import {PiMagnifyingGlassBold} from 'react-icons/pi';
import {useEffect, useState} from 'react';
import {Table} from '@tanstack/react-table';

export default function Filters({table}: { table: Table<any> }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [status, setStatus] = useState('all');

    useEffect(() => {
        table.getColumn('name')?.setFilterValue(searchTerm);
    }, [searchTerm, table]);

    useEffect(() => {
        if (status === 'all') {
            table.getColumn('isActive')?.setFilterValue(undefined);
        } else {
            table.getColumn('isActive')?.setFilterValue(status === 'active');
        }
    }, [status, table]);

    return (
        <div className="mb-4 flex flex-col gap-3 @lg:flex-row @lg:items-center @lg:justify-between">
            <div className="flex flex-col gap-3 @lg:flex-row @lg:items-center">
                <Input
                    type="search"
                    placeholder="Rechercher par nom..."
                    value={searchTerm}
                    onClear={() => setSearchTerm('')}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    inputClassName="h-9"
                    clearable
                    prefix={<PiMagnifyingGlassBold className="h-4 w-4"/>}
                />
                <Select
                    placeholder="Filtrer par statut"
                    options={[
                        {
                            label: 'Tous',
                            value: 'all',
                        },
                        {
                            label: 'Actifs',
                            value: 'active',
                        },
                        {
                            label: 'Inactifs',
                            value: 'inactive',
                        },
                    ]}
                    value={status}
                    onChange={(value: string) => setStatus(value)}
                    getOptionValue={(option) => option.value}
                    displayValue={(selected) =>
                        selected
                            ? [
                                {value: 'all', label: 'Tous'},
                                {value: 'active', label: 'Actifs'},
                                {value: 'inactive', label: 'Inactifs'},
                            ].find((option) => option.value === selected)?.label
                            : ''
                    }
                    selectClassName="h-9"
                    dropdownClassName="w-full"
                />
            </div>
        </div>
    );
}