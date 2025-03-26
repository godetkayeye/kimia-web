'use client';

import {quotationListColumns} from './columns';
import Table from '@core/components/table';
import TableFooter from '@core/components/table/footer';
import TablePagination from '@core/components/table/pagination';
import {useTanStackTable} from '@core/components/table/custom/use-TanStack-Table';
import {exportToCSV} from '@core/utils/export-to-csv';
import Filters from './filters';
import {Box} from 'rizzui';
import {Material} from "@/types";
import {useGetMaterialsQuery} from "@/services/materialQuery.ts";
import {useEffect} from "react";

export default function QuotationListTable() {
    const {data, isLoading, error} = useGetMaterialsQuery({});

    const {table, setData} = useTanStackTable<Material>({
        tableData: data ?? [],
        columnConfig: quotationListColumns,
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

    const selectedData = table
        .getSelectedRowModel()
        .rows.map((row) => row.original);

    function handleExportData() {
        exportToCSV(
            selectedData,
            'ID,TrackingNumber,CustomerName,CustomerEmail,ShippingDate,Status,Cost,CreatedAt',
            `shipment_data_${selectedData.length}`
        );
    }

    return (
        <Box>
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
        </Box>
    );
}
