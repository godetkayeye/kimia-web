'use client';

import {useState, useEffect} from 'react';
import Table from '@core/components/table';
import {useTanStackTable} from '@core/components/table/custom/use-TanStack-Table';
import TableFooter from '@core/components/table/footer';
import {teamColumns} from './columns';
import Filters from './filters';
import {exportToCSV} from '@core/utils/export-to-csv';
import {useGetTeamUsersQuery} from "@/services/teamQuery.ts";
import {TeamMember} from "@/types";

export default function InvitationMemberTable() {
    const {data = [], isLoading, error} = useGetTeamUsersQuery({filters: {'status[]': 'invited'}});
    const [tableData] = useState<TeamMember[]>(data);

    const {table, setData} = useTanStackTable<TeamMember>({
        tableData,
        columnConfig: teamColumns,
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
        exportToCSV(
            selectedData,
            'email,role,status,joinedAt,createdAt,lastConnectedAt',
            `team_members_data_${selectedData.length}`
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
