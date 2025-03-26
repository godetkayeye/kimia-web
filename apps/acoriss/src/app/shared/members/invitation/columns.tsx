import DateCell from '@core/ui/date-cell';
import {createColumnHelper} from '@tanstack/react-table';
import {Button, Checkbox} from 'rizzui';
import {InvitationTableActions} from './invitation-table-actions.tsx';
import {TeamMember} from "@/types";

const statusColors = {
    invited: 'secondary',
    active: 'primary',
    declined: 'danger',
    inactive: 'secondary',
};

const statusText = {
    invited: 'Invité',
    active: 'Accepté',
    declined: 'Rejeté',
    inactive: 'Inactif',
};

const columnHelper = createColumnHelper<TeamMember>();

export const teamColumns = [
        columnHelper.display({
            id: 'checked',
            size: 50,
            header: ({table}) => (
                <Checkbox
                    className="ps-3.5"
                    aria-label="Select all rows"
                    checked={table.getIsAllRowsSelected()}
                    onChange={() => table.toggleAllRowsSelected()}
                />
            ),
            cell: ({row}) => (
                <Checkbox
                    className="ps-3.5"
                    aria-label="Select row"
                    checked={row.getIsSelected()}
                    onChange={() => row.toggleSelected()}
                />
            ),
        }),
        columnHelper.accessor('user.email', {
            id: 'email',
            header: 'Email',
            cell: ({row}) => row.original.user.email,
        }),
        columnHelper.accessor('role.name', {
            id: 'role',
            header: 'Rôle',
            cell: ({row}) => row.original.role.name,
        }),
        columnHelper.accessor('status', {
            id: 'status',
            header: 'Status',
            cell: ({row}) => (
                <Button
                    size="sm"
                    variant="outline"
                    className={"w-[90px] whitespace-nowrap font-medium"}
                    color={statusColors[row.original.status as keyof typeof statusColors] as any}
                >
                    {statusText[row.original.status]}
                </Button>
            ),
        }),
        columnHelper.accessor('createdAt', {
            id: 'createdAt',
            size: 150,
            header: "Date de l'invitation",
            cell: ({row}) =>
                <DateCell
                    date={new Date(row.original.createdAt)}
                    dateFormat="DD MMM YYYY"
                    timeFormat="HH:mm"
                />,
        }),
        columnHelper.display({
            id: 'action',
            size: 120,
            cell: ({row}) => (
                <InvitationTableActions row={row.original}/>
            ),
        }),
    ]
;
