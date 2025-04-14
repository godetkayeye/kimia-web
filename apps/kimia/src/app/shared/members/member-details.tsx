import {useModal} from '@/app/shared/modal-views/use-modal';
import {PiXBold} from 'react-icons/pi';
import {ActionIcon, Title} from 'rizzui';
import {TeamMember} from "@/types";

export default function MemberDetails({data}: {
    data?: TeamMember;
}) {
    const {closeModal} = useModal();

    return (
        <div className="block">
            <div className="flex items-center justify-between border-b border-gray-200 p-5 md:p-7">
                <Title
                    as="h4"
                    className="font-lexend text-lg font-semibold md:text-xl"
                >
                    {data?.user.fullName}
                </Title>
                <ActionIcon
                    size="sm"
                    variant="text"
                    onClick={() => closeModal()}
                    className="p-0 text-gray-500 hover:!text-gray-900"
                >
                    <PiXBold className="size-5"/>
                </ActionIcon>
            </div>
            <div className="p-5 md:px-7 md:pb-7 md:pt-6">
                <ul className="space-y-4 text-xs sm:text-sm">
                    <li className="flex items-center">
                        Email :
                        <span className="ps-2 font-medium text-gray-1000">
                            {data?.user.email}
                        </span>
                    </li>
                    <li className="flex items-center">
                        Rôle :
                        <span className="ps-2 font-medium text-gray-1000">
                            {data?.role.name}
                        </span>
                    </li>
                    <li className="flex items-center">
                        Dernière connexion:
                        <span className="ps-2 font-medium text-gray-1000">
                            {data?.lastConnectedAt ? new Date(data?.lastConnectedAt).toLocaleDateString() : '-'}
                        </span>
                    </li>
                </ul>
            </div>
        </div>
    );
}
