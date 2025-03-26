'use client';

import React, {useEffect} from 'react';
import {defaultColumns} from './column';
import Table from '@core/components/table';
import TablePagination from '@core/components/table/pagination';
import {useTanStackTable} from '@core/components/table/custom/use-TanStack-Table';
import Filters from "@shared//tasks/task-summary/filters.tsx";
import {useGetTasksQuery} from "@/services/taskQuery";
import {Task} from "@/types";

export default function TaskSummary({className}: { className?: string }) {
    const {data, isLoading, error} = useGetTasksQuery({});

    const {table, setData} = useTanStackTable<Task>({
        tableData: data ?? [],
        columnConfig: defaultColumns,
        options: {
            initialState: {
                pagination: {
                    pageIndex: 0,
                    pageSize: 25,
                },
            },
            enableColumnResizing: false,
        },
    })

    useEffect(() => {
        if (!isLoading && data && data.length > 0)
            setData(data);
    }, [data, isLoading, setData]);

    return (
        <div className={className}>
            <Filters table={table}/>
            <Table
                table={table}
                variant="modern"
                classNames={{
                    container: 'border border-muted rounded-md',
                    rowClassName: 'last:border-0',
                }}
            />
            <TablePagination table={table} className="py-4"/>
        </div>
    );
}
