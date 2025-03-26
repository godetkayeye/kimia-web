"use client";

import { columns } from "./columns.tsx";
import Table from "@core/components/table";
import TableFooter from "@core/components/table/footer.tsx";
import TablePagination from "@core/components/table/pagination.tsx";
import { useTanStackTable } from "@core/components/table/custom/use-TanStack-Table.ts";
import { exportToCSV } from "@core/utils/export-to-csv.ts";
import Filters from "./filters.tsx";
import { Box } from "rizzui";


export default function OperationsListTable({data}) {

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
    },
  });


  const selectedData = table
    .getSelectedRowModel()
    .rows.map((row) => row.original);

  function handleExportData() {
    exportToCSV(
      selectedData,
      "ID,TrackingNumber,CustomerName,CustomerEmail,ShippingDate,Status,Cost,CreatedAt",
      `shipment_data_${selectedData.length}`
    );
  }

  return (
    <Box>
      <Filters table={table} />
      <Table
        table={table}
        variant="modern"
        classNames={{
          container: "border border-muted rounded-md",
          rowClassName: "last:border-0",
        }}
      />
      <TableFooter table={table} onExport={handleExportData} />
      <TablePagination table={table} className="py-4" />
    </Box>
  );
}
