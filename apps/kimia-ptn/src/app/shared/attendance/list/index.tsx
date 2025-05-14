'use client';

import Table from '@core/components/table';
import {columns} from './columns.tsx';
import TablePagination from '@core/components/table/pagination.tsx';
import {useTanStackTable} from '@core/components/table/custom/use-TanStack-Table.ts';
import Filters from "@shared//document/list/filters.tsx";
import {useEffect, useState} from "react";
import {useGetPresencesQuery} from '@/services/presenceQuery.ts';

export default function ListTable(
    {
        className,
        isWithFilter = true,
        isWithPagination = true,
    }: {
        className?: string,
        isWithFilter: boolean,
        isWithPagination: boolean,
    }
) {
    const [filters, setFilters] = useState({'order[checkIn]': 'desc'})
    const {data = [], isLoading, refetch} = useGetPresencesQuery({filters})

    useEffect(() => {
        refetch();
    }, [filters, refetch])


    const {table, setData} = useTanStackTable<any>({
        tableData: data,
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
        if (!isLoading && data && data.length > 0)
            setData(data)
    }, [data, isLoading, setData]);

    return (
        <div className={className}>
            {isWithFilter && <Filters table={table}/>}
            <Table
                table={table}
                variant="modern"
                classNames={{
                    container: 'border border-muted rounded-md',
                    rowClassName: 'last:border-0',
                }}
            />
            {isWithPagination && <TablePagination table={table} className="p-4"/>}
        </div>
    );
}
