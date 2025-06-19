'use client'

import Table from '@core/components/table'
import { useTanStackTable } from '@core/components/table/custom/use-TanStack-Table'
import TablePagination from '@core/components/table/pagination'
import { departmentsListColumns } from './columns'
import Filters from './filters'
import TableFooter from '@core/components/table/footer'
import cn from '@core/utils/class-names'
import { exportToCSV } from '@core/utils/export-to-csv'
import { Department } from '@core/types/department'
import { toast } from 'react-hot-toast'
import type { ButtonProps } from 'rizzui'
import { useDeleteDepartmentMutation, useGetDepartmentsQuery } from '@core/services/departmentQuery'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'

interface DepartmentTableProps {
    isWithFilter?: boolean;
    isWithFooter?: boolean;
    isWithExport?: boolean;
    isWithSelection?: boolean;
    isWithPagination?: boolean;
    pageSize?: number;
    classNames?: any;
    filterComponent?: React.ReactNode;
    onDeleteSuccess?: () => void;
    onExportSuccess?: () => void;
    exportButtonProps?: Partial<ButtonProps> & {
        label?: string;
        showCount?: boolean;
        hideWhenNoSelection?: boolean;
    };
}

export default function DepartmentTable({
    isWithFilter = true,
    isWithFooter = true,
    isWithExport = true,
    isWithSelection = true,
    isWithPagination = true,
    pageSize = 10,
    filterComponent,
    onDeleteSuccess,
    onExportSuccess,
    exportButtonProps = {},
    classNames = {
        container: 'border border-muted rounded-md',
        rowClassName: 'last:border-0'
    }
}: DepartmentTableProps) {
    const [deleteDepartment] = useDeleteDepartmentMutation()
    const { data = [], isLoading, error } = useGetDepartmentsQuery({
        filters: { 'order[name]': 'asc' }
    })
    const [tableData, setTableData] = useState<Department[]>([])

    const {
        hideWhenNoSelection = true
    } = exportButtonProps

    const handleDeleteRow = async (row: any) => {
        try {
            await deleteDepartment(row.id).unwrap()
            toast.success('Département supprimé avec succès')
            onDeleteSuccess?.()
        } catch (error) {
            toast.error('Une erreur est survenue lors de la suppression')
            console.error(error)
        }
    }

    const { table, setData } = useTanStackTable({
        tableData,
        columnConfig: departmentsListColumns(),
        options: {
            initialState: {
                pagination: {
                    pageIndex: 0,
                    pageSize: pageSize
                }
            },
            meta: {
                handleDeleteRow
            },
            enableColumnResizing: false
        }
    })

    useEffect(() => {
        if (!isLoading && data.length > 0) {
            // Filtrer pour ne garder que les départements sans parent (racines)
            const rootDepartments = data.filter(dept => !dept.parent);
            setTableData(rootDepartments);
            setData(rootDepartments);
        }
    }, [data, isLoading, setData]);

    const selectedData = table
        .getSelectedRowModel()
        .rows.map((row) => row.original)

    function handleExportData() {
        if (selectedData.length === 0) {
            toast.error('Veuillez sélectionner au moins un département')
            return
        }

        exportToCSV(
            selectedData,
            'ID,Nom,Description,Type,Actif,Date création,Date modification',
            `departments_data_${selectedData.length}`,
            (item: any): any => ({
                id: item.id,
                name: item.name,
                description: item.description || '-',
                type: item.departmentType?.name || '-',
                isActive: item.isActive ? 'Oui' : 'Non',
                createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
                updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY')
            })
        )

        toast.success(`${selectedData.length} département(s) exporté(s) avec succès`)
        onExportSuccess?.()
    }

    const shouldShowExportButton = () => {
        if (!isWithExport) return false
        return !(hideWhenNoSelection && selectedData.length === 0)
    }

    if (error) {
        return <div className="p-4 text-center text-red-500">Une erreur est survenue lors du chargement des données</div>
    }

    return (
        <>
            {isWithFilter && (filterComponent || <Filters table={table} />)}
            <Table 
                table={table} 
                variant="modern" 
                classNames={classNames} 
                isLoading={isLoading}
            />
            {isWithFooter && (
                <TableFooter 
                    table={table} 
                    onExport={handleExportData} 
                    showExportButton={shouldShowExportButton()}
                    exportButtonProps={exportButtonProps}
                />
            )}
            {isWithPagination && (
                <TablePagination
                    table={table}
                    className={cn('py-4')}
                />
            )}
        </>
    )
}