import {createColumnHelper} from '@tanstack/react-table';
import {Avatar, Badge, Checkbox} from 'rizzui';
import {InvitationTableActions} from './invitation-table-actions';
import {MemberInvitation} from "@core/types/member";
import DateCell from '@core/ui/date-cell';

const statusColors = {
    invited: 'warning',
    accepted: 'success',
    declined: 'danger',
    cancelled: 'secondary',
    expired: 'info',
} as const;

const statusText = {
    invited: 'Invitée',
    accepted: 'Acceptée',
    declined: 'Rejetée',
    cancelled: 'Annulée',
    expired: 'Expirée',
} as const;

const columnHelper = createColumnHelper<MemberInvitation>();

export const invitationColumns = [
    columnHelper.display({
        id: 'select',
        size: 50,
        header: ({table}) => (
            <Checkbox
                className="ps-3.5"
                aria-label="Sélectionner toutes les lignes"
                checked={table.getIsAllPageRowsSelected()}
                onChange={() => table.toggleAllPageRowsSelected()}
            />
        ),
        cell: ({row}) => (
            <Checkbox
                className="ps-3.5"
                aria-label="Sélectionner la ligne"
                checked={row.getIsSelected()}
                onChange={() => row.toggleSelected()}
            />
        ),
    }),
    columnHelper.accessor('user', {
        id: 'user',
        size: 300,
        header: 'Utilisateur',
        cell: ({row}) => (
            <div className="flex items-center gap-3">
                <Avatar
                    name={row.original.user?.fullName || row.original.email}
                    src={row.original.user?.avatar}
                    size="sm"
                    className="rounded-full"
                />
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-900">
                        {row.original.user?.fullName || 'Non défini'}
                    </span>
                    <span className="text-xs text-gray-500">
                        {row.original.email}
                    </span>
                </div>
            </div>
        ),
    }),
    columnHelper.accessor('profile', {
        id: 'profile',
        size: 150,
        header: 'Profile',
        cell: ({row}) => (
            row.original?.profile ? <Badge
                    variant="flat"
                    className="w-fit capitalize"
                    color="info"
                >
                    {row.original.profile.label}
                </Badge> :
                <Badge
                    variant="flat"
                    className="w-fit capitalize"
                    color="secondary"
                >
                    Non défini
                </Badge>
        ),
    }),
    columnHelper.accessor('status', {
        id: 'status',
        size: 150,
        header: 'Statut',
        cell: ({row}) => (
            <Badge
                variant="flat"
                className="w-fit capitalize"
                color={statusColors[row.original.status as keyof typeof statusColors]}
            >
                {statusText[row.original.status as keyof typeof statusText]}
            </Badge>
        ),
        filterFn: (row, id, value) => {
            return value === 'all' ? true : row.original.status === value;
        },
    }),
    columnHelper.accessor('createdAt', {
        id: 'createdAt',
        size: 200,
        header: "Date d'invitation",
        cell: ({row}) => (
            <div className="flex flex-col">
                <DateCell
                    date={new Date(row.original.createdAt)}
                    timeFormat="HH:mm"
                    className="text-sm text-gray-500"
                />
            </div>
        ),
    }),
    columnHelper.accessor('expiresAt', {
        id: 'expiresAt',
        size: 200,
        header: "Date d'expiration",
        cell: ({row}) => (
            row.original.expiresAt ? (
                <div className="flex flex-col">
                    <DateCell
                        date={new Date(row.original.expiresAt)}
                        timeFormat="HH:mm"
                        className="text-sm text-gray-500"
                    />
                </div>
            ) : (
                <span className="text-sm text-gray-500">-</span>
            )
        ),
    }),
    columnHelper.display({
        id: 'actions',
        size: 100,
        header: 'Actions',
        cell: ({row}) => (
            <InvitationTableActions
                row={row.original}
            />
        ),
    }),
];