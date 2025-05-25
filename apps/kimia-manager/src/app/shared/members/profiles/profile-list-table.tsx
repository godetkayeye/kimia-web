'use client';

import { useState, useEffect } from 'react';
import Table from '@core/components/table';
import { useTanStackTable } from '@core/components/table/custom/use-TanStack-Table';
import TableFooter from '@core/components/table/footer';
import { columns } from './columns';
import Filters from './filters';
import { exportToCSV } from '@core/utils/export-to-csv';
import { useGetProfilesQuery } from '@core/services/profileQuery';
import type { Profile } from '@core/types/profile';
import dayjs from 'dayjs';
import toast from 'react-hot-toast';

export default function ProfileListTable() {
    const { data = [], isLoading, error } = useGetProfilesQuery({ filters: {} });
    const [tableData] = useState<Profile[]>(data);

    const { table, setData } = useTanStackTable({
        tableData,
        columnConfig: columns,
        options: {
            initialState: {
                pagination: {
                    pageIndex: 0,
                    pageSize: 10,
                },
            },
            enableColumnResizing: false,
        },
    });

    useEffect(() => {
        if (!isLoading && data.length > 0) {
            setData(data);
        }
    }, [data, isLoading, setData]);

    const selectedData = table
        .getSelectedRowModel()
        .rows.map((row) => row.original);

    function handleExportData() {
        if (selectedData.length === 0) {
            toast.error('Veuillez sélectionner au moins un profil');
            return;
        }

        exportToCSV(
            selectedData,
            'Nom,Description,Permissions,Statut,Date création',
            `profiles_${selectedData.length}`,
            (item: Profile): any => ({
                label: item.label,
                description: item.description || '',
                permissions: item.permissions.join(', '),
                status: item.isActive ? 'Actif' : 'Inactif',
                createdAt: dayjs(item.createdAt).format('DD/MM/YYYY HH:mm')
            })
        );

        toast.success(`${selectedData.length} profil(s) exporté(s) avec succès`);
    }

    return (
        <>
            <Filters table={table} />
            <Table
                table={table}
                variant="modern"
                classNames={{
                    container: 'border border-muted rounded-md',
                    rowClassName: 'last:border-0',
                }}
            />
            <TableFooter table={table} onExport={handleExportData} />
        </>
    );
}
