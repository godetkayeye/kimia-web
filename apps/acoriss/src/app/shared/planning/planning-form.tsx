'use client';

import {PiXBold} from 'react-icons/pi';
import {Controller, SubmitHandler} from 'react-hook-form';
import {ActionIcon, Button, Input, MultiSelect, Select, Text, Textarea, Title} from 'rizzui';
import cn from '@core/utils/class-names.ts';
import {useModal} from '@shared//modal-views/use-modal.ts';
import {Form} from '@core/ui/form.tsx';
import toast from 'react-hot-toast';
import {DatePicker} from '@core/ui/datepicker.tsx';
import {CalendarPlanning} from '@/types';
import {types, typesTitleLabel} from "@shared//planning/select-options.ts";
import {PlanningFormInput, planningFormSchema} from "@/validators/create-planning.schema.ts";
import {useCreatePlanningMutation, useUpdatePlanningMutation} from "@/services/planningQuery.ts";
import {useGetUsersQuery} from "@/services/userQuery.ts";
import {useEffect, useState} from "react";

interface CreatePlanningProps {
    startDate?: Date;
    endDate?: Date;
    event?: any;
    planning?: CalendarPlanning;
    type?: string;
}

interface Option {
    value: string;
    label: string;
}

export default function PlanningForm({startDate, event, endDate, planning, type}: CreatePlanningProps) {
    const {closeModal} = useModal();
    const [createPlanning, {isLoading, error}] = useCreatePlanningMutation()
    const [updatePlanning, {isLoading: isUpdateLoading, error: updateError}] = useUpdatePlanningMutation()
    const {data: users = [], isLoading: isLoadingUsers} = useGetUsersQuery({});
    const [userOptions, setUserOptions] = useState<Option[]>([]);

    useEffect(() => {
        if (users && users.length > 0) {
            const options = users.map((user: any) => ({
                value: `api/users/${user.id}`,
                label: `${user.firstName} ${user.lastName} (${user?.office?.label})`,
            }));
            setUserOptions(options);
        }
    }, [users, isLoadingUsers]);

    const isUpdatePlanning = planning !== undefined;

    const onSubmit: SubmitHandler<PlanningFormInput> = async (data) => {
        try {
            const isNewPlanning = data.id == "" || data.id === undefined;

            if (isNewPlanning)
                await createPlanning({...data, type: type, id: null}).unwrap()
            else
                await updatePlanning({id: data.id, data: data}).unwrap()

            toast.success(
                <Text as="b">
                    Planning {isNewPlanning ? 'crée' : 'modifié'} avec succès
                </Text>
            );

            closeModal();
        } catch (e) {
            toast.error(
                <Text as="b">
                    Error lors de l&#39;envoi
                </Text>
            );
        }
    };

    return (
        <div className="m-auto p-4 md:px-7 md:py-10">
            <div className="mb-6 flex items-center justify-between">
                <Title as="h3" className="text-lg">
                    {`${isUpdatePlanning ? 'Modifier' : 'Créer'} ${typesTitleLabel[type] || 'un planning'}`}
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

            <Form<PlanningFormInput>
                validationSchema={planningFormSchema}
                onSubmit={onSubmit}
                useFormProps={{
                    defaultValues: {
                        ...planning,
                        startDate: startDate ?? planning?.startDate,
                        endDate: endDate ?? planning?.endDate,
                    },
                }}
                className="grid grid-cols-1 gap-5 @container md:grid-cols-2 [&_label]:font-medium"
            >
                {({register, control, watch, formState: {errors}}) => {
                    const startDate = watch('startDate');
                    const endDate = watch('endDate');
                    return (
                        <>
                            <input type="hidden" {...register('id')} value={planning?.id}/>
                            <Input
                                label="Titre"
                                placeholder="Entrer un titre"
                                {...register('title')}
                                className="col-span-full"
                                error={errors.title?.message}
                            />

                            <Textarea
                                label="Description"
                                placeholder="Entrer un description"
                                {...register('description')}
                                error={errors.description?.message}
                                textareaClassName="h-20"
                                className="col-span-full"
                            />

                            <Input
                                label="Type"
                                placeholder="Entrer un type"
                                {...register('category')}
                                className="col-span-full"
                                error={errors.category?.message}
                            />

                            <Controller
                                name="startDate"
                                control={control}
                                render={({field: {value, onChange}}) => (
                                    <DatePicker
                                        popperPlacement="top-start"
                                        selected={value}
                                        onChange={onChange}
                                        selectsStart
                                        startDate={value}
                                        endDate={endDate}
                                        minDate={new Date()}
                                        showTimeSelect
                                        dateFormat="MMMM d, yyyy h:mm"
                                        className="date-picker-event-calendar"
                                        placeholderText="Date de début"
                                    />
                                )}
                            />
                            <Controller
                                name="endDate"
                                control={control}
                                render={({field: {value, onChange}}) => (
                                    <DatePicker
                                        popperPlacement="top-start"
                                        selected={value}
                                        onChange={onChange}
                                        selectsEnd
                                        minDate={startDate}
                                        startDate={startDate}
                                        endDate={value}
                                        showTimeSelect
                                        dateFormat="MMMM d, yyyy h:mm"
                                        className="date-picker-event-calendar"
                                        placeholderText="Date de fin"
                                    />
                                )}
                            />
                            <Controller
                                control={control}
                                name="users"
                                render={({field: {value, onChange}}) => (
                                    <MultiSelect
                                        label="Membres"
                                        placeholder="Sélectionner membre"
                                        value={value}
                                        options={userOptions}
                                        onChange={onChange}
                                        error={errors?.users?.message as string}
                                        className="col-span-full"
                                    />
                                )}
                            />
                            <div className={cn('col-span-full grid grid-cols-2 gap-4 pt-5')}>
                                <Button
                                    variant="outline"
                                    className="w-full @xl:w-auto dark:hover:border-gray-400"
                                    onClick={() => closeModal()}
                                >
                                    Annuler
                                </Button>
                                <Button
                                    type="submit"
                                    className="hover:gray-700 w-full @xl:w-auto"
                                    isLoading={isLoading || isUpdateLoading}
                                >
                                    Enregistrer
                                </Button>
                            </div>
                        </>
                    );
                }}
            </Form>
        </div>
    );
}
