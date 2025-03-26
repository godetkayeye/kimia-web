import {useModal} from '@/app/shared/modal-views/use-modal';
import {PiXBold} from 'react-icons/pi';
import {ActionIcon, Badge, Title} from 'rizzui';
import {Task, TaskPriorityColors, TaskComplexities, TaskPriorities} from "@/types";
import Link from "next/link";
import DateCell from "@core/ui/date-cell.tsx";

export default function TaskDetails({data}: {
    data?: Task;
}) {
    const {closeModal} = useModal();

    return (
        <div className="block">
            <div className="flex items-center justify-between border-b border-gray-200 p-5 md:p-7">
                <Title
                    as="h4"
                    className="font-lexend text-lg font-semibold md:text-xl"
                >
                    {data?.name}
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
                        Date de début:{' '}
                        <span className="ps-2 font-medium text-gray-1000">
                            <DateCell dateFormat="DD MMM YYYY" date={new Date(data.startDate)}/>
                        </span>
                    </li>
                    <li className="flex items-center">
                        Date d&#39;échéance:{' '}
                        <span className="ps-2 font-medium text-gray-1000">
                            <DateCell dateFormat="DD MMM YYYY" date={new Date(data.dueDate)}/>
                        </span>
                    </li>
                    <li className="flex items-center">
                        Priorité:{' '}
                        <span className="ps-2 font-medium text-gray-1000">
                            <div className="flex items-center gap-2">
                                <Badge
                                    renderAsDot
                                    color={TaskPriorityColors[data.priority as keyof typeof TaskPriorityColors] as any}
                                />
                                <span>{TaskPriorities[data.priority]}</span>
                            </div>
                        </span>
                    </li>
                    <li className="flex items-center">
                        Complexité:{' '}
                        <span className="ps-2 font-medium text-gray-1000">
                            {TaskComplexities[data.complexity]}
                        </span>
                    </li>
                    <li className="flex items-center">
                        Personne(s) assignée(s):{' '}
                        <span className="">
                            {data.assignments.length > 0
                                ? data.assignments
                                    .map((assignment) => (<>
                                        <Link href={""} className="mx-1 font-medium text-gray-1000">
                                            {assignment.user.fullName}
                                        </Link>
                                    </>))
                                : '(non assigné)'}
                        </span>
                    </li>
                    <li className="flex items-center">
                        Coût budgétisé:{' '}
                        <span className="ps-2 font-medium text-gray-1000">
                            {data?.cost?.budgetedCost}
                        </span>
                    </li>
                    <li className="flex items-center">
                        Coût actuel:{' '}
                        <span className="ps-2 font-medium text-gray-1000">

                        </span>
                    </li>
                    <li className="flex items-center">
                        État:{' '}
                        <span className="ps-2 font-medium text-gray-1000">

                        </span>
                    </li>
                </ul>
            </div>
        </div>
    );
}
