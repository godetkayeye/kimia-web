import cn from '@core/utils/class-names.ts';
import {formatDate} from '@core/utils/format-date.ts';
import {useModal} from '@shared//modal-views/use-modal.ts';
import {PiUsers, PiXBold} from 'react-icons/pi';
import {ActionIcon, Button, Text, Title} from 'rizzui';
import {MdInfoOutline, MdOutlineCalendarMonth} from 'react-icons/md';
import PlanningForm from '@shared//planning/planning-form.tsx';
import {types, typesLabel} from "@shared//planning/select-options.ts";
import {CalendarPlanning} from '@/types';

function DetailsPlannings({planning, type}: { planning: CalendarPlanning, type?: string }) {
    const {openModal, closeModal} = useModal();

    function handleEditModal() {
        closeModal()
        openModal({
            view: <PlanningForm planning={planning}/>,
            customSize: '650px',
        });
    }

    return (
        <div className="m-auto p-4 md:px-7 md:pb-10 md:pt-6">
            <div className="mb-6 flex items-center justify-between">
                <Title as="h3" className="text-xl xl:text-2xl">
                    Détails du {typesLabel[type]}
                </Title>
                <ActionIcon
                    size="sm"
                    variant="text"
                    onClick={() => closeModal()}
                    className="p-0 text-gray-500 hover:!text-gray-900"
                >
                    <PiXBold className="h-[18px] w-[18px]"/>
                </ActionIcon>
            </div>

            <div>
                <Title as="h4" className="text-lg font-medium xl:text-xl xl:leading-7">
                    {planning.title}
                </Title>
                {planning.description && (
                    <Text className="mt-3 xl:leading-6">{planning.description}</Text>
                )}
                <ul className="mt-7 flex flex-col gap-[18px] text-gray-600">
                    <li className="flex gap-2">
                        <MdInfoOutline className="h-5 w-5"/>
                        <span>Type :</span>
                        <span className="font-medium text-gray-1000">
                          {types.find((type) => type.value === planning.type)?.label || "Type inconnu"}
                        </span>
                    </li>
                    {planning?.category && (
                        <li className="flex gap-2">
                            <MdInfoOutline className="h-5 w-5"/>
                            <span>Catégorie :</span>
                            <span className="font-medium text-gray-1000">
                              {planning.category}
                            </span>
                        </li>
                    )}
                    <li className="flex gap-2">
                        <PiUsers className="h-5 w-5"/>
                        <span>Membres :</span>
                        <span className="font-medium text-gray-1000">
                            <ul className="">
                                {planning?.users?.length > 0 ?
                                    // eslint-disable-next-line react/jsx-key
                                    planning.users.map((item: any) => (<li>{item.displayName}</li>)) : 'Aucun membre'
                                }
                            </ul>
                        </span>
                    </li>
                    <li className="flex gap-2">
                        <MdOutlineCalendarMonth className="h-5 w-5"/>
                        <span>Début :</span>
                        <span className="font-medium text-gray-1000">
                          {formatDate(planning.startDate, 'D MMMM YYYY')} à {formatDate(planning.startDate, 'HH:mm', 'fr_FR')}
                        </span>
                    </li>
                    <li className="flex gap-2">
                        <MdOutlineCalendarMonth className="h-5 w-5"/>
                        <span>Fin :</span>
                        <span className="font-medium text-gray-1000">
                          {formatDate(planning.endDate, 'D MMMM YYYY')} à {formatDate(planning.endDate, 'HH:mm', 'fr_FR')}
                        </span>
                    </li>
                </ul>
                <div className={cn('grid grid-cols-2 gap-4 pt-5')}>
                    <Button
                        variant="outline"
                        onClick={() => closeModal()}
                    >
                        Annuler
                    </Button>
                    <Button onClick={handleEditModal}>Modifier</Button>
                </div>
            </div>
        </div>
    )
}

export default DetailsPlannings
