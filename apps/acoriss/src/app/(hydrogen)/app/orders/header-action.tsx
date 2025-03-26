
'use client';

import dynamic from 'next/dynamic';
import {Button, cn} from 'rizzui';
import {useModal} from '@/app/shared/modal-views/use-modal';
import {PiPlusBold} from 'react-icons/pi';

const CreateTeamMemberForm = dynamic(
    () => import('@shared//members/create-team-member-from.tsx'),
    {
        ssr: false,
    }
);

interface HeaderActionProps {
    className?: string;
}

export default function HeaderAction({className}: HeaderActionProps) {
    const {openModal} = useModal();
    return (
        <>
            <div className={cn(className, 'mt-4 flex flex-wrap items-center gap-4')}>
                <Button
                    className="w-full text-xs @lg:w-auto sm:text-sm"
                    onClick={() =>
                        openModal({
                            view: <CreateTeamMemberForm/>,
                            customSize: '600px',
                        })
                    }
                >
                    <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                    Enregistrer une commande
                </Button>
            </div>
        </>
    );
}
