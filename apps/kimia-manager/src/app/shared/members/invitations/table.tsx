'use client';

import {useState, useEffect} from 'react';
import Table from '@core/components/table';
import {useTanStackTable} from '@core/components/table/custom/use-TanStack-Table';
import TableFooter from '@core/components/table/footer';
import {invitationColumns} from './columns';
import Filters from './filters';
import {exportToCSV} from '@core/utils/export-to-csv';
import {MemberInvitation} from "@core/types/member";
import {useGetInvitationsQuery} from "@core/services/invitationQuery";
import dayjs from 'dayjs';
import toast from 'react-hot-toast';

export default function InvitationMemberTable() {
    const {data = [], isLoading, error} = useGetInvitationsQuery({filters: {}});
    const [tableData] = useState<MemberInvitation[]>(data);

    const {table, setData} = useTanStackTable({
        tableData,
        columnConfig: invitationColumns,
        options: {
            initialState: {
                pagination: {
                    pageIndex: 0,
                    pageSize: 7,
                },
            },
            enableColumnResizing: false,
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
        if (selectedData.length === 0) {
            toast.error('Veuillez sélectionner au moins une ligne');
            return;
        }

        exportToCSV(
            selectedData,
            'Email,Profile,Statut,Date invitation',
            `invitations_${selectedData.length}`,
            (item: MemberInvitation):any => ({
                email: item.email,
                profile: item.profile.label,
                status: formatStatus(item.status),
                createdAt: dayjs(item.createdAt).format('DD/MM/YYYY HH:mm')
            })
        );
        
        toast.success(`${selectedData.length} invitation(s) exportée(s) avec succès`);
    }

    function formatStatus(status: string): string {
        switch (status) {
            case 'invited':
                return 'Invité';
            case 'active':
                return 'Actif';
            case 'declined':
                return 'Refusé';
            case 'inactive':
                return 'Inactif';
            default:
                return status;
        }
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
