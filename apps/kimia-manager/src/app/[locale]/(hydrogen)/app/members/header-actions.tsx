'use client'

import { Button } from 'rizzui'
import { PiClockUser, PiUserPlusBold } from 'react-icons/pi'
import cn from '@core/utils/class-names'
import { useModal } from '@shared/modal-views/use-modal'
import dynamic from 'next/dynamic'
import { routes } from '@core/config/routes'
import Link from 'next/link'

const InviteMemberForm = dynamic(
    () => import('@shared/members/invite-member-form'),
    { ssr: false }
)

interface HeaderActionsProps {
    className?: string;
    create?: boolean;
    invite?: boolean;
}

export default function HeaderActions({ className, create = false, invite = false }: HeaderActionsProps) {
    const { openModal } = useModal()

    return (
        <div className={cn(className, 'mt-4 flex flex-wrap items-center gap-4')}>
            {invite && (
                <Button
                    className="w-full text-xs @lg:w-auto sm:text-sm"
                    variant="outline"
                    onClick={() =>
                        openModal({
                            view: <InviteMemberForm />,
                            customSize: '600px'
                        })
                    }
                >
                    <PiClockUser className="me-1.5 h-[17px] w-[17px]" />
                    Inviter un membre
                </Button>
            )}
            {create && (
                <Link href={routes.members.create}>
                    <Button
                        className="w-full text-xs @lg:w-auto sm:text-sm"
                    >
                        <PiUserPlusBold className="me-1.5 h-[17px] w-[17px]" />
                        Ajouter un membre
                    </Button>
                </Link>
            )}
        </div>
    )
}