'use client'

import { routes } from '@core/config/routes'
import DeletePopover from '@core/components/delete-popover'
import EyeIcon from '@core/components/icons/eye'
import PencilIcon from '@core/components/icons/pencil'
import { createColumnHelper } from '@tanstack/react-table'
import Link from 'next/link'
import { ActionIcon, Badge, Checkbox, Flex, Text, Tooltip } from 'rizzui'
import React from 'react'
import DateCell from '@core/ui/date-cell'
import { useTranslations } from 'next-intl'
import AvatarCard from '@core/ui/avatar-card'
import { MemberStatus } from '@core/types/member'

const statusColors = {
    inactive: 'secondary',
    active: 'success',
    pending: 'warning',
    terminated: 'danger',
    suspended: 'danger'
} as { [key: string]: string }

const columnHelper = createColumnHelper<any>()

export const columns = () => {
    const t = useTranslations()

    return [
        columnHelper.display({
            id: 'select',
            size: 50,
            header: ({ table }) => (
                <Checkbox
                    className="ps-3.5"
                    aria-label={t('member.selectAll')}
                    checked={table.getIsAllPageRowsSelected()}
                    onChange={() => table.toggleAllPageRowsSelected()}
                />
            ),
            cell: ({ row }) => (
                <Checkbox
                    className="ps-3.5"
                    aria-label={t('member.selectRow')}
                    checked={row.getIsSelected()}
                    onChange={() => row.toggleSelected()}
                    disabled={!row.getCanSelect()}
                />
            )
        }),

        columnHelper.accessor('name', {
            id: 'name',
            size: 200,
            header: t('member.columns.fullName'),
            enableSorting: true,
            cell: ({ row }) => (
                <Link href={routes.members.view(row.original.id)}>
                    <AvatarCard
                        src={row.original?.photo?.contentUrl}
                        name={row.original.fullName}
                        description={row.original.email}
                        avatarProps={{
                            name: row.original.fullName,
                            size: 'lg',
                            className: 'rounded-lg'
                        }}
                    />
                </Link>
            )
        }),
        columnHelper.accessor('profile.label', {
            id: 'profile.label',
            size: 200,
            header: t('member.columns.profile'),
            enableSorting: true,
            cell: ({ row }) => (
                row.original.profile ? (
                    <Text>{row.original.profile.label}</Text>
                ) : (
                    <Text className="text-red-500">{t('member.profile.empty')}</Text>
                )
            )
        }),
        columnHelper.accessor('status', {
            id: 'status',
            size: 100,
            header: t('member.columns.status'),
            enableSorting: true,
            cell: ({ row }) => {
                const status = row.original.status
                const statusColor =
                    status === MemberStatus.ACTIVE ? 'success' :
                        status === MemberStatus.PENDING ? 'warning' :
                            status === MemberStatus.INACTIVE ? 'secondary' :
                                'danger'
                return (
                    <Badge
                        color={statusColor}
                        className="capitalize gap-1"
                        variant="flat"
                        size="md"
                    >
                        <Badge
                            renderAsDot
                            color={statusColors[status] as any}
                        />
                        {t('member.status.' + status.toLowerCase())}
                    </Badge>
                )
            }
        }),
        columnHelper.accessor('createdAt', {
            id: 'createdAt',
            size: 200,
            header: t('member.columns.createdAt'),
            enableSorting: true,
            cell: ({ row }) => <DateCell dateFormat="DD/MM/YYYY" date={new Date(row.original.createdAt)} />
        }),
        columnHelper.display({
            id: 'action',
            size: 120,
            cell: ({ row, table: { options: { meta } } }) => (
                <Flex align="center" justify="end" gap="3" className="pe-4">
                    <Tooltip size="sm" content={t('common.actions.view')} placement="top" color="invert">
                        <Link href={routes.members.view(row.original.id)}>
                            <ActionIcon as="span" size="sm" variant="outline" aria-label={t('common.actions.view')}>
                                <EyeIcon className="h-4 w-4" />
                            </ActionIcon>
                        </Link>
                    </Tooltip>
                    <Tooltip size="sm" content={t('common.actions.edit')} placement="top" color="invert">
                        <Link href={routes.members.edit(row.original.id)}>
                            <ActionIcon as="span" size="sm" variant="outline" aria-label={t('common.actions.edit')}>
                                <PencilIcon className="h-4 w-4" />
                            </ActionIcon>
                        </Link>
                    </Tooltip>
                    <Tooltip size="sm" content={t('common.actions.delete')} placement="top" color="invert">
                        <DeletePopover
                            title={t('member.delete.title', { name: row.original.fullName })}
                            description={t('member.delete.confirmation', { name: row.original.fullName })}
                            textYes={t('common.text-yes')}
                            textNo={t('common.text-no')}
                            onDelete={() => meta?.handleDeleteRow && meta?.handleDeleteRow(row.original)}
                        />
                    </Tooltip>
                </Flex>
            )
        })
    ]
}