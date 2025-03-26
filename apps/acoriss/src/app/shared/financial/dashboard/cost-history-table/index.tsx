'use client';

import Table from '@core/components/table';
import {costHistoryColumns} from './columns';
import {useTanStackTable} from '@core/components/table/custom/use-TanStack-Table';
import TablePagination from '@core/components/table/pagination';
import Filters from './filters';
import {useGetCostsQuery} from "@/services/costQuery.ts";
import {useEffect} from "react";
import {Cost} from "@/types";

export default function CostHistoryTable({className}: {
    className?: string;
}) {
    const {data, isLoading, error} = useGetCostsQuery({});

    const {table, setData} = useTanStackTable<Cost>({
        tableData: data ?? [],
        columnConfig: costHistoryColumns,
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
            setData(data);
    }, [data, isLoading, setData]);

    return (
        <div className={className}>
            <Filters table={table}/>
            <Table
                table={table}
                variant="modern"
                classNames={{
                    container: 'border border-muted rounded-md mt-5',
                    rowClassName: 'last:border-0',
                }}
            />
            <TablePagination table={table} className="p-4"/>
        </div>
    );
}
