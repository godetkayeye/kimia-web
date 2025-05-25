'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { routes } from '@core/config/routes';
import Table from '@core/components/table';
import { useTanStackTable } from '@core/components/table/custom/use-TanStack-Table';
import TableFooter from '@core/components/table/footer';
import { columns } from './columns';
import Filters from './filters';
import { useGetArticleCategoriesQuery, useDeleteArticleCategoryMutation } from '@core/services/articleCategoryQuery';
import { ArticleCategory } from '@core/types/article-category';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';
import { exportToCSV } from '@core/utils/export-to-csv';
import type { ButtonProps } from 'rizzui';

interface CategoryTableProps {
  isWithFilter?: boolean;
  isWithFooter?: boolean;
  isWithExport?: boolean;
  isWithSelection?: boolean;
  pageSize?: number;
  className?: string;
  filterComponent?: React.ReactNode;
  onDeleteSuccess?: () => void;
  onExportSuccess?: () => void;
  exportButtonProps?: Partial<ButtonProps> & {
    label?: string;
    showCount?: boolean;
    hideWhenNoSelection?: boolean;
  };
}

export default function CategoryTable({
  isWithFilter = true,
  isWithFooter = true,
  isWithExport = true,
  isWithSelection = true,
  pageSize = 10,
  className = '',
  filterComponent,
  onDeleteSuccess,
  onExportSuccess,
  exportButtonProps = {},
}: CategoryTableProps) {
  const [deleteCategory] = useDeleteArticleCategoryMutation();
  const { data = [], isLoading, error } = useGetArticleCategoriesQuery({
    filters: { 'order[createdAt]': 'desc' }
  });
  const [tableData, setTableData] = useState<ArticleCategory[]>([]);

  const {
    label = 'Exporter',
    showCount = true,
    hideWhenNoSelection = true
  } = exportButtonProps;

  const handleDeleteRow = async (row: any) => {
    try {
      await deleteCategory(row.id).unwrap();
      toast.success('Catégorie supprimée avec succès');
      onDeleteSuccess?.();
    } catch (error) {
      toast.error('Une erreur est survenue lors de la suppression');
      console.error(error);
    }
  };

  const { table, setData } = useTanStackTable({
    tableData,
    columnConfig: columns,
    options: {
      initialState: {
        pagination: {
          pageIndex: 0,
          pageSize,
        },
      },
      enableColumnResizing: false,
      enableRowSelection: isWithSelection,
      enableMultiRowSelection: isWithSelection,
      meta: {
        handleDeleteRow,
      },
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
    .rows.map((row: any) => row.original);

  function handleExportData() {
    if (selectedData.length === 0) {
      toast.error('Veuillez sélectionner au moins une ligne');
      return;
    }

    exportToCSV(
      selectedData,
      'ID,Nom,Description,Articles,Visible,Actif,Date création',
      `categories_data_${selectedData.length}`,
      (item: ArticleCategory): any => ({
        id: item.id,
        name: item.name,
        description: item.description || '-',
        articlesCount: item.articlesCount || 0,
        isVisible: item.isVisible ? 'Oui' : 'Non',
        isActive: item.isActive ? 'Oui' : 'Non',
        createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
      })
    );
    
    toast.success(`${selectedData.length} catégorie(s) exportée(s) avec succès`);
    onExportSuccess?.();
  }

  const shouldShowExportButton = () => {
    if (!isWithExport) return false;
    return !(hideWhenNoSelection && selectedData.length === 0);
  };

  if (error) {
    return <div className="p-4 text-center text-red-500">Une erreur est survenue lors du chargement des données</div>;
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {isWithFilter && (filterComponent || <Filters table={table} />)}
      
      <Table
        table={table}
        variant="modern"
        isLoading={isLoading}
        classNames={{
          container: 'border border-muted rounded-md',
          rowClassName: 'last:border-0',
        }}
      />

      {isWithFooter && (
        <TableFooter 
          table={table} 
          onExport={shouldShowExportButton() ? handleExportData : undefined}
          showDownloadButton={shouldShowExportButton()}
        />
      )}
    </div>
  );
}
