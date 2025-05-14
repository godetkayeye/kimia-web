'use client';

import {PiXBold} from 'react-icons/pi';
import {Controller, SubmitHandler} from 'react-hook-form';
import {ActionIcon, Button, Input, Select, Text, Title} from 'rizzui';
import cn from '@core/utils/class-names.ts';
import {useModal} from '@shared//modal-views/use-modal.ts';
import {Form} from '@core/ui/form.tsx';
import toast from 'react-hot-toast';
import {DatePicker} from '@core/ui/datepicker.tsx';
import {ReportFormInput, reportFormSchema} from "@/validators/create-report.schema.ts";
import {useCreateReportMutation, useUpdateReportMutation} from "@/services/reportQuery.ts";
import {useGetUsersQuery} from "@/services/userQuery.ts";
import React, {useEffect, useState} from "react";
import {useSession} from "next-auth/react";

interface CreateReportProps {
    id?: number;
    report?: any;
}

interface Option {
    value: string;
    label: string;
}

export default function CreateReport({id, report}: CreateReportProps) {
    const {data: session} = useSession();
    const {closeModal} = useModal();
    const [createReport, {isLoading}] = useCreateReportMutation()
    const [updateReport, {isLoading: isUpdateLoading}] = useUpdateReportMutation()
    const {data: users = [], isLoading: isLoadingUsers} = useGetUsersQuery({});
    const [userOptions, setUserOptions] = useState<Option[]>([]);
    const [reset, setReset] = useState({})

    useEffect(() => {
        if (users && users.length > 0) {
            const options = users.map((user: any) => ({
                value: `api/users/${user.id}`,
                label: user.label,
            }));
            setUserOptions(options);
        }
    }, [users, isLoadingUsers]);

    const onSubmit: SubmitHandler<ReportFormInput> = async (data) => {
        try {
            const user = data.user ?? `api/users/${session.user?.id}`;

            const action = id
                ? updateReport({id, data})
                : createReport({...data, user})

            await action.unwrap();

            setReset({});
            closeModal();

            toast.success(`Rapport ${id ? 'modifié' : 'généré'} avec succès !`);
        } catch (error) {
            toast.error('Erreur lors de l\'envoi du formulaire');
        }
    }

    return (
        <div className="m-auto p-4 md:px-7 md:py-10">
            <div className="mb-6 flex items-center justify-between">
                <Title as="h3" className="text-lg">
                    {`${id ? 'Modifier' : 'Créer'} un rapport`}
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

            <Form<ReportFormInput>
                validationSchema={reportFormSchema}
                resetValues={reset}
                onSubmit={onSubmit}
                useFormProps={{
                    mode: 'onChange',
                    defaultValues: report,
                }}
                className="grid grid-cols-1 gap-5 @container md:grid-cols-2 [&_label]:font-medium"
            >
                {({register, control, watch, formState: {errors}}) => {
                    const startDate = watch('startDate');
                    const endDate = watch('endDate');

                    return (
                        <>
                            <Input
                                label="Nom"
                                placeholder="Entrer un nom"
                                {...register('label')}
                                className="col-span-full"
                                error={errors.label?.message}
                            />

                            {!id && (
                                <>
                                    {session?.user?.roles?.includes("ROLE_ADMIN") && (
                                        <Controller
                                            control={control}
                                            name="user"
                                            render={({field: {value, onChange}}) => (
                                                <Select
                                                    options={userOptions}
                                                    value={userOptions.find(option => option.value === value) || null}
                                                    onChange={(selectedOption) => onChange(selectedOption)}
                                                    label="Département"
                                                    labelClassName="text-gray-900"
                                                    dropdownClassName="!z-[1] h-auto"
                                                    className="col-span-full"
                                                    getOptionValue={(option: any) => option.value}
                                                />
                                            )}
                                        />
                                    )}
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
                                                dateFormat="MMMM d, yyyy"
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
                                                dateFormat="MMMM d, yyyy"
                                                className="date-picker-event-calendar"
                                                placeholderText="Date de fin"
                                            />
                                        )}
                                    />
                                </>
                            )}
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
                    )
                }}
            </Form>
        </div>
    );
}
