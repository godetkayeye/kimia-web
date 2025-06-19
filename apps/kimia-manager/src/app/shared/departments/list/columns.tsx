'use client'

import { Checkbox, Text, Badge } from 'rizzui'
import { createColumnHelper } from '@tanstack/react-table'
import { routes } from '@core/config/routes'
import DateCell from '@core/ui/date-cell'
import { useTranslations } from 'next-intl'
import TableRowActionGroup from '@core/components/table-utils/table-row-action-group'
import Link from 'next/link'

export const departmentsListColumns = () => {
    const t = useTranslations()
    const columnHelper = createColumnHelper<any>()

    return [
        columnHelper.display({
            id: 'checked',
            size: 50,
            header: ({ table }) => (
                <Checkbox
                    className="ps-3.5"
                    aria-label={t('department.selectAll')}
                    checked={table.getIsAllRowsSelected()}
                    onChange={() => table.toggleAllRowsSelected()}
                />
            ),
            cell: ({ row }) => (
                <Checkbox
                    className="ps-3.5"
                    aria-label={t('department.selectRow')}
                    checked={row.getIsSelected()}
                    onChange={() => row.toggleSelected()}
                />
            )
        }),
        columnHelper.accessor('label', {
            id: 'label',
            header: t('department.columns.name'),
            cell: ({ row: { original } }) => (
                <Link 
                    href={routes.departments.view(original.id)}
                    className="font-medium text-gray-900 hover:text-primary"
                >
                    {original.name}
                </Link>
            )
        }),
        columnHelper.accessor('description', {
            id: 'description',
            header: t('department.columns.description'),
            cell: ({ row: { original } }) => {
                if (!original?.description) {
                    return <Text className="text-gray-400">-</Text>;
                }
                
                // Créer un élément temporaire pour extraire le texte du HTML
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = original.description;
                const textContent = tempDiv.textContent || tempDiv.innerText || '';
                
                // Limiter le texte à 50 caractères
                const truncatedText = textContent.length > 50 
                    ? textContent.substring(0, 50) + '...' 
                    : textContent;columnHelper.accessor('description', {
                    id: 'description',
                    header: t('department.columns.description'),
                    cell: ({ row: { original } }) => {
                        if (!original?.description) {
                            return <Text className="text-gray-400">-</Text>;
                        }

                        // Créer un élément temporaire pour extraire le texte du HTML
                        const tempDiv = document.createElement('div');
                        tempDiv.innerHTML = original.description;
                        const textContent = tempDiv.textContent || tempDiv.innerText || '';

                        // Limiter le texte à 50 caractères
                        const truncatedText = textContent.length > 50
                            ? textContent.substring(0, 50) + '...'
                            : textContent;

                        return (
                            <div className="flex items-center gap-2">
                                <Text
                                    className="text-gray-500 truncate max-w-xs"
                                    title={textContent} // Afficher le texte complet au survol
                                >
                                    {truncatedText}
                                </Text>
                            </div>
                        );
                    }
                })
                
                return (
                    <div className="flex items-center gap-2">
                        <Text 
                            className="text-gray-500 truncate max-w-xs" 
                            title={textContent} // Afficher le texte complet au survol
                        >
                            {truncatedText}
                        </Text>
                    </div>
                );
            }
        }),
        columnHelper.accessor('isActive', {
            id: 'isActive',
            header: t('department.columns.status'),
            cell: ({ row: { original } }) => (
                <Badge
                    variant="flat"
                    color={original.isActive ? 'success' : 'danger'}
                    className="gap-1"
                    size="sm"
                >
                    <Badge
                        renderAsDot
                        color={original.isActive ? 'success' : 'danger'}
                    />
                    {original.isActive ? t('department.status.active') : t('department.status.inactive')}
                </Badge>
            )
        }),
        columnHelper.accessor('departmentType', {
            id: 'departmentType',
            header: t('department.columns.departmentType'),
            cell: ({ row: { original } }) => {
                if (!original.departmentType) {
                    return <Text className="text-gray-400">-</Text>
                }
                return original.departmentType.name
            }
        }),
        columnHelper.accessor('isBookable', {
            id: 'isBookable',
            header: t('department.columns.bookable'),
            cell: ({ row: { original } }) => (
                <Badge
                    variant="flat"
                    color={original.isBookable ? 'primary' : 'secondary'}
                    className="gap-1"
                    size="sm"
                >
                    <Badge
                        renderAsDot
                        color={original.isBookable ? 'primary' : 'secondary'}
                    />
                    {original.isBookable ? t('department.bookable.yes') : t('department.bookable.no')}
                </Badge>
            )
        }),
        columnHelper.accessor('createdAt', {
            id: 'createdAt',
            header: t('department.columns.created_at'),
            cell: ({ row }) => <DateCell dateFormat="DD/MM/YYYY" date={new Date(row.original.createdAt)} />
        }),
        columnHelper.display({
            header: '',
            id: 'action',
            size: 130,
            cell: (
                {
                    row,
                    table: {
                        options: { meta }
                    }
                }) => (
                <TableRowActionGroup
                    viewUrl={routes.departments.view(row.original.id)}
                    editUrl={routes.departments.edit(row.original.id)}
                    deletePopoverTitle={t('department.delete.title')}
                    deletePopoverDescription={t('department.delete.confirmation', { name: row.original.name })}
                    onDelete={() => meta?.handleDeleteRow?.(row.original)}
                />
            )
        })
    ]
}