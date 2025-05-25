'use client';

import React, {useEffect} from 'react';
import Table from '@core/components/table';
import {useTanStackTable} from '@core/components/table/custom/use-TanStack-Table';
import TablePagination from '@core/components/table/pagination';
import {useGetDocumentTypesQuery, useDeleteDocumentTypeMutation} from '@core/services/documentTypeQuery';
import {getDocumentTypeColumns} from './columns';
import Filters from './filters';
import {useModal} from '@/app/shared/modal-views/use-modal';
import useAuth from '@/hooks/use-auth';
import toast from 'react-hot-toast';
import CreateDocumentType from "@shared/departments/types/create/create-document-type";

export default function ListTable({
    className,
    isWithFilter = true,
    isWithPagination = true,
}: {
    className?: string;
    isWithFilter?: boolean;
    isWithPagination?: boolean;
}) {
    const {data = [], isLoading, error} = useGetDocumentTypesQuery();
    const [deleteDocumentType] = useDeleteDocumentTypeMutation();
    const {hasPermission} = useAuth();
    const {openModal} = useModal();

    const handleEditModal = (documentType: any) => {
        openModal({
            view: <CreateDocumentType id={documentType.id} documentType={documentType} />,
            customSize: '600px',
        });
    };

    const handleDelete = async (id: string) => {
        try {
            await deleteDocumentType(id).unwrap();
            toast.success('Type de document supprimé avec succès');
        } catch (error) {
            console.error('Erreur lors de la suppression:', error);
            toast.error('Erreur lors de la suppression du type de document');
        }
    };

    // Créer les colonnes avec les props passées comme un objet
    const columns = getDocumentTypeColumns({
        hasPermission,
        handleEditModal,
        handleDelete
    });

    const {table, setData} = useTanStackTable<any>({
        tableData: data,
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

    useEffect(() => {
        if (!isLoading && data && data.length > 0)
            setData(data);
    }, [data, isLoading, setData]);

    if (isLoading) return <div>Chargement...</div>;
    if (error) return <div>Erreur lors du chargement des types de documents</div>;

    return (
        <div className={className}>
            {isWithFilter && (
                <Filters table={table}/>
            )}
            <Table
                table={table}
                variant="modern"
                classNames={{
                    container: 'border border-muted rounded-md',
                    rowClassName: 'last:border-0',
                }}
            />
            {isWithPagination && (
                <TablePagination table={table} className="p-4"/>
            )}
        </div>
    );
}