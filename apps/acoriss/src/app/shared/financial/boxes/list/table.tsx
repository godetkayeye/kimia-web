'use client';

import {columns} from './columns';
import Table from '@core/components/table';
import TableFooter from '@core/components/table/footer.tsx';
import TablePagination from '@core/components/table/pagination.tsx';
import {useTanStackTable} from '@core/components/table/custom/use-TanStack-Table.ts';
import {exportToCSV} from '@core/utils/export-to-csv.ts';
import Filters from './filters.tsx';
import {useEffect} from "react";
import {useGetBoxesQuery} from "@/services/boxesQuery.ts";
import { useDeleteBoxMutation } from "@/services/boxesQuery";
import toast from "react-hot-toast";
import {Box} from "@/types";


export default function BoxesListTable() {
    const [deleteBox] = useDeleteBoxMutation();
    const { data, isLoading } = useGetBoxesQuery({});

    const handleDeleteRow = async (row: any) => {
        try {
            await deleteBox(row.id).unwrap();
            toast.success('Caisse supprimée avec succès');
        } catch (error) {
            toast.error('Une erreur est survenue lors de la suppression');
            console.error(error);
        }
    };

    const { table, setData } = useTanStackTable<any>({
        tableData: data ?? [],
        columnConfig: columns,
        options: {
            initialState: {
                pagination: {
                    pageIndex: 0,
                    pageSize: 10,
                },
            },
            enableColumnResizing: false,
            meta: {
                handleDeleteRow,
            },
        },
    });

    useEffect(() => {
        if (!isLoading && data && data.length > 0)
            setData(data);
    }, [data, isLoading, setData]);

    const selectedData = table
        .getSelectedRowModel()
        .rows.map((row) => row.original);

    function handleExportData() {
        exportToCSV(
            selectedData,
            'ID,Nom,Description,Type,Devise,Solde,État',
            `caisses_${selectedData.length}`,
            (item: Box) => ({
                id: item.id,
                name: item.name,
                description: item.description || '',
                type: item.type,
                currency: item.currency?.code,
                balance: item.balance,
                isActive: item.isActive ? 'Actif' : 'Inactif',
            })
        );
    }

    return (
        <>
            <Filters table={table}/>
            <Table
                table={table}
                variant="modern"
                classNames={{
                    container: 'border border-muted rounded-md',
                    rowClassName: 'last:border-0',
                }}
            />
            <TableFooter table={table} onExport={handleExportData}/>
            <TablePagination table={table} className="py-4"/>
        </>
    );
}
