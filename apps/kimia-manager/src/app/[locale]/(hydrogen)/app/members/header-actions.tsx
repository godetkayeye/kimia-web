'use client';

import { useRouter } from 'next/navigation';
import { Button } from 'rizzui';
import { PiPlusBold } from 'react-icons/pi';
import cn from '@core/utils/class-names';
import { useModal } from '@shared/modal-views/use-modal';
import dynamic from 'next/dynamic';
import {routes} from "@core/config/routes";

const InviteMemberForm = dynamic(
    () => import('@shared/members/invite-member-form'),
    { ssr: false }
);

interface HeaderActionsProps {
    className?: string;
    create?: boolean;
    invite?: boolean;
}

export default function HeaderActions({className, create = false, invite = false}: HeaderActionsProps) {
    const router = useRouter();
    const { openModal } = useModal();

    return (
        <div className={cn(className, 'mt-4 flex flex-wrap items-center gap-4')}>
            {create && (
                <Button
                    className="w-full text-xs @lg:w-auto sm:text-sm"
                    onClick={() => router.push(routes.members.create)}
                >
                    <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                    Ajouter un membre
                </Button>
            )}
            {invite && (
                <Button
                    className="w-full text-xs @lg:w-auto sm:text-sm"
                    onClick={() =>
                        openModal({
                            view: <InviteMemberForm />,
                            customSize: '600px',
                        })
                    }
                >
                    <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                    Inviter un membre
                </Button>
            )}
        </div>
    );
}