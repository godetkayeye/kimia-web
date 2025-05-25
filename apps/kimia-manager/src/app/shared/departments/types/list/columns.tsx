'use client';

import {Badge, Button, Tooltip} from 'rizzui';
import {PiInfoBold, PiPencilBold, PiTrashBold} from 'react-icons/pi';
import DateCell from "@core/ui/date-cell";
import {createColumnHelper} from '@tanstack/react-table';
import DeletePopover from "@core/components/delete-popover";

const columnHelper = createColumnHelper<any>();

// Définir un type pour les props injectées
type ColumnProps = {
    hasPermission: (permission: string) => boolean;
    handleEditModal: (documentType: any) => void;
    handleDelete: (id: string) => Promise<void>;
};

// Exporter les colonnes comme une fonction qui prend les props
export const getDocumentTypeColumns = ({
    hasPermission,
    handleEditModal,
    handleDelete
}: ColumnProps) => [
    columnHelper.accessor('name', {
        id: 'name',
        header: 'Nom',
        cell: ({row}) => (
            <div className="flex items-center gap-2">
                <span className="font-medium">{row.original.name}</span>
            </div>
        ),
    }),
    columnHelper.accessor('description', {
        id: 'description',
        header: 'Description',
        cell: ({row}) => {
            const description = row.original.description;
            return (
                <div className="flex items-center gap-2">
                    {description ? (
                        <Tooltip
                            content={description}
                            placement="top"
                            className="max-w-xs"
                        >
                            <span className="flex items-center gap-1 cursor-help">
                                <PiInfoBold className="h-4 w-4 text-gray-500"/>
                                {description.length > 30
                                    ? `${description.substring(0, 30)}...`
                                    : description}
                            </span>
                        </Tooltip>
                    ) : (
                        <span className="text-gray-500">-</span>
                    )}
                </div>
            );
        },
    }),
    columnHelper.accessor('isActive', {
        id: 'isActive',
        header: 'Statut',
        cell: ({row}) => (
            <div className="flex items-center gap-2">
                <Badge
                    variant="flat"
                    color={row.original.isActive ? 'success' : 'danger'}
                    className="capitalize"
                >
                    {row.original.isActive ? 'Actif' : 'Inactif'}
                </Badge>
            </div>
        ),
    }),
    columnHelper.accessor('createdAt', {
        id: 'createdAt',
        size: 80,
        header: "Date de création",
        cell: ({row}) => <DateCell dateFormat="DD/MM/YYYY" date={new Date(row.original.createdAt)}/>
    }),
    columnHelper.display({
        id: 'actions',
        header: 'Actions',
        cell: ({row}) => (
            <div className="flex items-center justify-end gap-3 pe-4">
                {hasPermission("ROLE_DOCUMENT_TYPE_EDIT") && (
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditModal(row.original)}
                    >
                        <PiPencilBold className="h-4 w-4"/>
                    </Button>
                )}
                {hasPermission("ROLE_DOCUMENT_TYPE_DELETE") && (
                    <DeletePopover
                        title={`Supprimer ${row.original.name}`}
                        description="Êtes-vous sûr de vouloir supprimer ce type de document ? Cette action ne peut pas être annulée."
                        onDelete={() => handleDelete(row.original.id)}
                    >
                        <Button size="sm" variant="text" color="danger">
                            <PiTrashBold className="h-4 w-4"/>
                        </Button>
                    </DeletePopover>
                )}
            </div>
        ),
    }),
];
