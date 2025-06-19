'use client'

import Table from '@core/components/table'
import { useTanStackTable } from '@core/components/table/custom/use-TanStack-Table'
import TablePagination from '@core/components/table/pagination'
import { cardsListColumns } from './columns'
import Filters from './filters'
import TableFooter from '@core/components/table/footer'
import cn from '@core/utils/class-names'
import { exportToCSV } from '@core/utils/export-to-csv'
import { Card } from '@core/types/card'
import { toast } from 'react-hot-toast'
import type { ButtonProps } from 'rizzui'
import { useDeleteCardMutation, useGetCardsQuery } from '@core/services/cardQuery'
import { useEffect, useState } from 'react'
import { Checkbox } from 'rizzui'

interface CardTableProps {
    isWithFilter?: boolean;
    isWithFooter?: boolean;
    isWithExport?: boolean;
    isWithSelection?: boolean;
    pageSize?: number;
    filterComponent?: React.ReactNode;
    onDeleteSuccess?: () => void;
    onExportSuccess?: () => void;
    exportButtonProps?: {
        label?: string;
        showCount?: boolean;
        hideWhenNoSelection?: boolean;
    } & ButtonProps;
    classNames?: {
        container?: string;
        rowClassName?: string;
    };
}

export default function CardTable({
                                      isWithFilter = true,
                                      isWithFooter = true,
                                      isWithExport = true,
                                      isWithSelection = true,
                                      pageSize = 10,
                                      filterComponent,
                                      onDeleteSuccess,
                                      onExportSuccess,
                                      exportButtonProps = {},
                                      classNames = {
                                          container: 'border border-muted rounded-md',
                                          rowClassName: 'last:border-0'
                                      }
                                  }: CardTableProps) {
    const [deleteCard] = useDeleteCardMutation()
    const { data = [], isLoading, error } = useGetCardsQuery({
        filters: { 'order[createdAt]': 'desc' }
    })
    const [tableData, setTableData] = useState<Card[]>([])

    const {
        label = 'Exporter',
        showCount = true,
        hideWhenNoSelection = true
    } = exportButtonProps

    const handleDeleteRow = async (row: Card) => {
        try {
            await deleteCard(row.id).unwrap()
            toast.success('Carte supprimée avec succès')
            onDeleteSuccess?.()
        } catch (error) {
            console.error('Error deleting card:', error)
            toast.error('Erreur lors de la suppression de la carte')
        }
    }

    const handleMultipleDelete = async (ids: string[]) => {
        try {
            await Promise.all(ids.map(id => deleteCard(id).unwrap()))
            toast.success(`${ids.length} cartes supprimées avec succès`)
            onDeleteSuccess?.()
        } catch (error) {
            console.error('Error deleting multiple cards:', error)
            toast.error('Erreur lors de la suppression des cartes')
        }
    }

    const { table, setData } = useTanStackTable({
        tableData,
        columnConfig: cardsListColumns,
        options: {
            initialState: {
                pagination: {
                    pageIndex: 0,
                    pageSize: pageSize
                }
            },
            meta: {
                handleDeleteRow,
                handleMultipleDelete
            },
            enableColumnResizing: false
        }
    })

    useEffect(() => {
        if (!isLoading && data.length > 0) {
            setTableData(data)
            setData(data)
        }
    }, [data, isLoading, setData])

    const selectedData = table
        .getSelectedRowModel()
        .rows.map((row) => row.original)

    const handleExportData = () => {
        if (selectedData.length === 0) {
            toast.error('Veuillez sélectionner au moins une ligne')
            return
        }

        exportToCSV(
            selectedData,
            'ID, name,number,type.name,status,expiryDate',
            `cards_data_${selectedData.length}`,
            (item: any): any => ({
                id: item.id,
                name: item.name,
                number: item.number,
                type: item.type?.name || 'N/A',
                status: item.status,
                expiryAt: item.expiryAt ? new Date(item.expiryAt).toLocaleDateString() : 'N/A'
            })
        )

        toast.success(`${selectedData.length} carte(s) exportée(s) avec succès`)
        onExportSuccess?.()
    }

    return (
        <>
            {isWithFilter && <Filters table={table} />}
            <Table table={table} variant="modern" classNames={classNames} />
            {isWithFooter && <TableFooter table={table} onExport={handleExportData} />}

            {isWithFooter && (
                <TableFooter
                    table={table}
                    paginationClassName="mt-5"
                    exportButtonProps={{
                        onClick: handleExportData,
                        children: (
                            <>
                                {label}
                                {showCount && selectedData.length > 0
                                    ? ` (${selectedData.length})`
                                    : ''}
                            </>
                        ),
                        className: cn(
                            hideWhenNoSelection &&
                            selectedData.length === 0 &&
                            'hidden'
                        ),
                        ...exportButtonProps
                    }}
                />
            )}
        </>
    )
}