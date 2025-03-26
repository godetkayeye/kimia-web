'use client';

import {useState, useEffect} from 'react';
import Table from '@core/components/table';
import {useTanStackTable} from '@core/components/table/custom/use-TanStack-Table';
import TableFooter from '@core/components/table/footer';
import {columns} from './columns';
import Filters from './filters';
import {exportToCSV} from '@core/utils/export-to-csv';
import {useDeleteMemberMutation, useGetMembersQuery} from "@/services/membersQuery.ts";
import {Box, Member} from "@/types";
import toast from "react-hot-toast";
import dayjs from 'dayjs';

export default function MemberTable() {
    const [deleteMember] = useDeleteMemberMutation();
    const {data = [], isLoading, error} = useGetMembersQuery({});
    const [tableData] = useState<Member[]>(data);

    const handleDeleteRow = async (row: any) => {
        try {
            await deleteMember(row.id).unwrap();
            toast.success('Membre supprimé avec succès');
        } catch (error) {
            toast.error('Une erreur est survenue lors de la suppression');
            console.error(error);
        }
    };

    const {table, setData} = useTanStackTable<any>({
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
            meta: {
                handleDeleteRow,
            },
        },
    });

    useEffect(() => {
        if (!isLoading && data.length > 0)
            setData(data);
    }, [data, isLoading, setData]);

    const selectedData = table
        .getSelectedRowModel()
        .rows.map((row) => row.original);

    function handleExportData() {
        exportToCSV(
            selectedData,
            'ID,Nom complet,Profil,Statut,Date création,Date modification',
            `members_data_${selectedData.length}`,
            (item: Member): any => ({
                id: item.id,
                fullName: item.user.fullName,
                profile: item.profile.label,
                status: item.status === 'A' ? 'Actif' : 'Inactif',
                createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
                updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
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
        </>
    );
}
