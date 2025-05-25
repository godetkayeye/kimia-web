'use client';

import Table from '@core/components/table';
import {useTanStackTable} from '@core/components/table/custom/use-TanStack-Table';
import TablePagination from '@core/components/table/pagination';
import {articlesListColumns,} from './columns';
import Filters from './filters';
import TableFooter from '@core/components/table/footer';
import cn from '@core/utils/class-names';
import {exportToCSV} from '@core/utils/export-to-csv';
import {Article} from "@core/types/article";
import {toast} from "react-hot-toast";
import type {ButtonProps} from "rizzui";
import {useDeleteArticleMutation, useGetArticlesQuery} from "@core/services/articleQuery";
import dayjs from "dayjs";
import {useEffect, useState} from "react";


interface ArticleTableProps {
    isWithFilter?: boolean;
    isWithFooter?: boolean;
    isWithExport?: boolean;
    isWithSelection?: boolean;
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

export default function ArticleTable({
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
                                             rowClassName: 'last:border-0',
                                         }
                                     }: ArticleTableProps) {
    const [deleteArticle] = useDeleteArticleMutation();
    const {data = [], isLoading, error} = useGetArticlesQuery({
        filters: {'order[createdAt]': 'desc'}
    });
    const [tableData, setTableData] = useState<Article[]>([]);

    const {
        label = 'Exporter',
        showCount = true,
        hideWhenNoSelection = true
    } = exportButtonProps;

    const handleDeleteRow = async (row: any) => {
        try {
            await deleteArticle(row.id).unwrap();
            toast.success('Article supprimé avec succès');
            onDeleteSuccess?.();
        } catch (error) {
            toast.error('Une erreur est survenue lors de la suppression');
            console.error(error);
        }
    };

    const {table, setData} = useTanStackTable({
        tableData,
        columnConfig: articlesListColumns,
        options: {
            initialState: {
                pagination: {
                    pageIndex: 0,
                    pageSize: pageSize,
                },
            },
            meta: {
                handleDeleteRow: (row: any) => {
                    setData((prev) => prev.filter((r) => r.id !== row.id));
                },
                handleMultipleDelete: (rows: any) => {
                    setData((prev) => prev.filter((r) => !rows.includes(r)));
                },
            },
            enableColumnResizing: false,
        },
    });

    useEffect(() => {
        if (!isLoading && data.length > 0) {
            setTableData(data);
            setData(data);
        }
    }, [data, isLoading, setData]);

    const selectedData = table
        .getSelectedRowModel()
        .rows.map((row) => row.original);

    function handleExportData() {
        if (selectedData.length === 0) {
            toast.error('Veuillez sélectionner au moins une ligne');
            return;
        }

        exportToCSV(
            selectedData,
            'ID,Nom,Référence,Catégorie,Prix,Stock,Date création,Date modification',
            `articles_data_${selectedData.length}`,
            (item: any): any => ({
                id: item.id,
                name: item.name,
                reference: item.reference || '-',
                category: item.category?.name || '-',
                price: item.price,
                stock: item.stock,
                createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
                updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
            })
        );

        toast.success(`${selectedData.length} article(s) exporté(s) avec succès`);
        onExportSuccess?.();
    }

    const shouldShowExportButton = () => {
        if (!isWithExport) return false;
        return !(hideWhenNoSelection && selectedData.length === 0);
    };

    if (error) {
        return <div className="p-4 text-center text-red-500">Une erreur est survenue lors du chargement des
            données</div>;
    }

    return (
        <>
            {isWithFilter && <Filters table={table}/>}
            <Table table={table} variant="modern" classNames={classNames}/>
            {isWithFooter && <TableFooter table={table} onExport={handleExportData}/>}
            <TablePagination
                table={table}
                className={cn('py-4')}
            />
        </>
    );
}
