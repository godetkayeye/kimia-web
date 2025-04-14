'use client';

import {createColumnHelper} from '@tanstack/react-table';
import {Checkbox, Text} from 'rizzui';
import DateCell from '@core/ui/date-cell';
import {Cost} from "@/types";
import TableRowActionGroup from "./table-row-action-group.tsx";
import {toCurrency} from "@core/utils/to-currency.ts";

const columnHelper = createColumnHelper<Cost>();

const types: Record<string, string> = {
    labor: "Main d'œuvre",
    material: 'Matériel',
    equipment: 'Équipement',
    subcontractor: 'Sous-traitant',
    permit: 'Permis',
    insurance: 'Assurance',
    contingency: 'Contingence',
    overhead: 'Frais généraux',
    transport: 'Transport',
    miscellaneous: 'Divers',
    task: "Coût d'une tâche",
};

export const costHistoryColumns = [
    columnHelper.display({
        id: 'select',
        size: 50,
        header: ({table}) => (
            <Checkbox
                className="ps-3.5"
                aria-label="Select all rows"
                checked={table.getIsAllPageRowsSelected()}
                onChange={() => table.toggleAllPageRowsSelected()}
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
    columnHelper.accessor('description', {
        id: 'description',
        size: 175,
        header: 'Description',
        cell: ({row}) => <Text className="line-clamp-2">{row.original.description}</Text>,
    }),
    columnHelper.accessor('type', {
        id: 'type',
        size: 150,
        header: 'Catégorie',
        cell: ({row}) => (
            <Text className="font-medium text-gray-900">
                {types[row.original.type]}
            </Text>
        ),
    }),
    columnHelper.accessor('budgetedCost', {
        id: 'budgetedCost',
        size: 150,
        header: 'Coût budgété',
        cell: ({row}) => {
            const budgetedCost = row.original.budgetedCost;
            return (
                <Text className="whitespace-nowrap font-semibold text-gray-900">
                    {budgetedCost !== undefined ?
                        <span className="text-gray-900">{toCurrency(budgetedCost)}</span> : 'N/A'}
                </Text>
            );
        },
    }),
    columnHelper.accessor('actualCost', {
        id: 'actualCost',
        size: 150,
        header: 'Coût engagé',
        cell: ({row}) => {
            const actualCost = row.original.actualCost;
            return (
                <Text className="whitespace-nowrap font-semibold">
                    {actualCost !== undefined ? <span className="text-gray-900">{toCurrency(actualCost)}</span> : 'N/A'}
                </Text>
            );
        },
    }),
    columnHelper.accessor('actualCost', {
        id: 'deviation',
        size: 150,
        header: 'Écart',
        cell: ({row}) => {
            const budgetedCost = row.original?.budgetedCost ?? 0;
            const actualCost = row.original?.actualCost ?? 0;
            const deviation = budgetedCost - actualCost
            return (
                <Text className="whitespace-nowrap font-semibold">
                    {deviation !== 0 ? <span className="text-gray-900">{toCurrency(deviation)}</span> : 'N/A'}
                </Text>
            );
        },
    }),
    columnHelper.accessor('createdAt', {
        id: 'createdAt',
        header: 'Date',
        cell: ({row}) => <DateCell date={new Date(row.original.createdAt)} timeFormat="HH:mm"/>,
    }),
    columnHelper.display({
        id: 'actions',
        size: 140,
        cell: ({row}) => (
            <TableRowActionGroup/>
        ),
    }),
];
