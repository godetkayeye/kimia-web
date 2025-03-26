'use client';

import {categories} from '@/data/product-categories';
import Table from '@core/components/table';
import {useTanStackTable} from '@core/components/table/custom/use-TanStack-Table';
import {categoriesColumns} from './columns';
import TableFooter from '@core/components/table/footer';
import TablePagination from '@core/components/table/pagination';
import Filters from './filters';
import {useGetCategoriesQuery} from "@/services/categoriesQuery.ts";
import {useEffect} from "react";

export default function CategoryTable() {
    const {data, isLoading, error} = useGetCategoriesQuery({});

    const {table, setData} = useTanStackTable<any>({
        tableData: data ?? [],
        columnConfig: categoriesColumns,
        options: {
            initialState: {
                pagination: {
                    pageIndex: 0,
                    pageSize: 10,
                },
            },
            meta: {
                handleDeleteRow: (row) => {
                    setData((prev) => prev.filter((r) => r.id !== row.id));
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
            <TableFooter table={table}/>
            <TablePagination table={table} className="py-4"/>
        </>
    );
}
