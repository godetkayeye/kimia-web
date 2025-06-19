'use client';

import {useState, useEffect, ReactNode} from 'react';
import Table from '@core/components/table';
import { useTanStackTable } from '@core/components/table/custom/use-TanStack-Table';
import TableFooter from '@core/components/table/footer';
import { columns } from './columns';
import Filters from './filters';
import { exportToCSV } from '@core/utils/export-to-csv';
import { useDeleteMemberMutation, useGetMembersQuery } from "@core/services/memberQuery";
import { Member, MemberStatus } from '@core/types/member'
import toast from "react-hot-toast";
import dayjs from 'dayjs';
import type { ButtonProps } from 'rizzui';
import { useTranslations } from 'next-intl';

interface MemberTableProps {
    isWithFilter?: boolean;
    isWithFooter?: boolean;
    isWithExport?: boolean;
    isWithSelection?: boolean;
    pageSize?: number;
    className?: string;
    filterComponent?: ReactNode;
    onDeleteSuccess?: () => void;
    onExportSuccess?: () => void;
    exportButtonProps?: ButtonProps & {
        label?: string;
        showCount?: boolean;
        hideWhenNoSelection?: boolean;
    };
}

export default function MemberTable({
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
}: MemberTableProps) {
    const t = useTranslations('member');
    const tCommon = useTranslations('common');
    
    const [deleteMember] = useDeleteMemberMutation();
    const { data = [], isLoading, error } = useGetMembersQuery({});
    const [tableData, setTableData] = useState<Member[]>([]);

    const {
        hideWhenNoSelection = true
    } = exportButtonProps;

    const handleDeleteRow = async (row: any) => {
        try {
            await deleteMember(row.id).unwrap();
            toast.success(t('notifications.deleted'));
            onDeleteSuccess?.();
        } catch (error) {
            toast.error(tCommon('errors.delete'));
            console.error(error);
        }
    };

    const { table, setData } = useTanStackTable({
        tableData,
        columnConfig: columns(),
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
            toast.error(tCommon('errors.selectAtLeastOneRow'));
            return;
        }

        exportToCSV(
            selectedData,
            'ID,' + tCommon('text-full-name') + ',' + tCommon('text-profile') + ',' + 
            tCommon('text-status') + ',' + tCommon('text-created-at') + ',' + tCommon('text-updated-at'),
            `members_data_${selectedData.length}`,
            (item: Member): any => ({
                id: item.id,
                fullName: item.fullName || item.firstname + ' ' + item.lastname || '-',
                profile: item?.profile?.label || '-',
                status: t('status.' + item.status.toLowerCase()),
                createdAt: dayjs(item.createdAt).format('DD/MM/YYYY'),
                updatedAt: dayjs(item.updatedAt).format('DD/MM/YYYY'),
            })
        );
        
        toast.success(t('notifications.exported', { count: selectedData.length }));
        onExportSuccess?.();
    }

    const shouldShowExportButton = () => {
        if (!isWithExport) return false;
        return !(hideWhenNoSelection && selectedData.length === 0);
    };

    if (error) {
        return <div className="p-4 text-center text-red-500">{tCommon('errors.loading')}</div>;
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