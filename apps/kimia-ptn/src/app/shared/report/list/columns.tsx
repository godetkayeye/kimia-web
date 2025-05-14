'use client';

import {Checkbox, Text} from 'rizzui';
import {createColumnHelper} from '@tanstack/react-table';
import TableRowActionGroup from "./table-row-action-group.tsx";
import DateCell from "@core//ui/date-cell.tsx";

const columnHelper = createColumnHelper<any>();

export const columns = [
        columnHelper.display({
            id: 'checked',
            size: 50,
            header: ({table}) => (
                <Checkbox
                    className="ps-3.5"
                    aria-label="Select all rows"
                    checked={table.getIsAllRowsSelected()}
                    onChange={() => table.toggleAllRowsSelected()}
                />
            ),
            cell: ({row}) => (
                <Checkbox
                    className="ps-3.5"
                    aria-label="Select row"
                    checked={row.getIsSelected()}
                    onChange={() => row.toggleSelected()}
                />
            ),
        }),
        columnHelper.accessor('label', {
            id: 'label',
            size: 175,
            header: 'Nom du rapport',
            cell: ({row: {original}}) => (<Text className="text-gray-500">{original.label} </Text>),
        }),
        columnHelper.accessor('office.label', {
            id: 'office',
            header: 'Département',
            cell: ({row: {original}}) => (
                <Text className="text-gray-500">{original.office?.label ?? "N/A"}</Text>
            ),
        }),
        columnHelper.accessor('generatedBy.displayName', {
            id: 'generatedBy',
            header: 'Généré par',
            cell: ({row: {original}}) => (
                <Text className="text-gray-500">{original.generatedBy?.displayName ?? "N/A"}</Text>
            ),
        }),
        columnHelper.accessor('startDate', {
            id: 'startDate',
            size: 80,
            header: "Du",
            cell: ({row}) => row.original.startDate ?
                <DateCell dateFormat="DD/MM/YYYY" date={new Date(row.original.startDate)}/> :
                <Text className="text-gray-500">-</Text>,
        }),
        columnHelper.accessor('endDate', {
            id: 'endDate',
            size: 80,
            header: "Au",
            cell: ({row}) => row.original.endDate ?
                <DateCell dateFormat="DD/MM/YYYY" date={new Date(row.original.endDate)}/> :
                <Text className="text-gray-500">-</Text>,
        }),
        columnHelper.accessor('createdAt', {
            id: 'createdAt',
            size: 80,
            header: "Date de création",
            cell: ({row}) => <DateCell dateFormat="DD/MM/YYYY à HH:mm" date={new Date(row.original.createdAt)}/>
        }),
        columnHelper.accessor('id', {
            header: '',
            size: 30,
            enableSorting: false,
            cell: ({row}) => (
                <TableRowActionGroup
                    report={row.original}
                />
            ),
        }),
    ]
;