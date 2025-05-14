import { Button, Text } from "rizzui";
import { Table as ReactTableType } from "@tanstack/react-table";
import { PiFilePdf } from "react-icons/pi"; // Ajout de l'icône PDF

interface TableToolbarProps<TData extends Record<string, any>> {
  table: ReactTableType<TData>;
  showDownloadButton?: boolean;
  onExport?: () => void;
  onExportPdf?: () => void; // Nouvelle prop pour l'export PDF
}

export default function TableFooter<TData extends Record<string, any>>({
  table,
  showDownloadButton = true,
  onExport,
  onExportPdf,
}: TableToolbarProps<TData>) {
  const checkedItems = table.getSelectedRowModel().rows.map((row) => row.original);
  const meta = table.options.meta;

  if (checkedItems.length === 0) {
    return null;
  }

  return (
    <div className="sticky bottom-0 left-0 z-10 mt-2.5 flex w-full items-center justify-between rounded-md border border-gray-300 bg-gray-0 px-5 py-3.5 text-gray-900 shadow-sm dark:border-gray-300 dark:bg-gray-100 dark:text-white dark:active:bg-gray-100">
      <div>
        <Text as="strong">{checkedItems.length}</Text>
        {checkedItems.length >= 2 ? " Categories" : " Category"} selected{" "}
        <Button
          size="sm"
          variant="text"
          className="underline"
          color="danger"
          // onClick={() => meta?.handleMultipleDelete?.(checkedItems)}
        >
          Delete Them
        </Button>
      </div>
      <div className="flex gap-2">
        {showDownloadButton && (
          <Button
            size="sm"
            onClick={onExport}
            className="dark:bg-gray-300 dark:text-gray-800"
          >
            Download {checkedItems.length} {checkedItems.length > 1 ? "Items" : "Item"}
          </Button>
        )}
        {onExportPdf && (
          <Button
            size="sm"
            onClick={onExportPdf}
            className="dark:bg-gray-300 dark:text-gray-800 flex items-center gap-2"
          >
            <PiFilePdf className="h-4 w-4" />
            Export PDF
          </Button>
        )}
      </div>
    </div>
  );
}
