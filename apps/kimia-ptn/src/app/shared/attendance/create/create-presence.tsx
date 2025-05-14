'use client';

import React, {useEffect, useState} from 'react';
import {Controller, SubmitHandler} from 'react-hook-form';
import {ActionIcon, Button, Select, Textarea, Title} from 'rizzui';
import {Form} from '@core/ui/form';
import {toast} from "react-hot-toast";
import {CreatePresenceInput, createPresenceSchema} from '@/validators/create-presence.schema';
import {useCreatePresenceMutation, useUpdatePresenceMutation} from '@/services/presenceQuery';
import {useGetUsersQuery} from '@/services/userQuery';
import {useModal} from "@shared//modal-views/use-modal.ts";
import {PiXBold} from "react-icons/pi";

export default function CreatePresence({id, item}: {
    id?: string;
    item?: CreatePresenceInput;
}) {
    const {closeModal} = useModal()
    const [createPresence, {isLoading}] = useCreatePresenceMutation();
    const [updatePresence, {isLoading: isLoadingUpdate}] = useUpdatePresenceMutation();
    const [reset, setReset] = useState({});
    const {data: users, isLoading: usersIsLoading} = useGetUsersQuery({});
    const [userOptions, setUserOptions] = useState<any[]>([]);

    useEffect(() => {
        if (users && users.length > 0) {
            const options = users.map((user: any) => ({
                value: `/api/users/${user.id}`,
                label: user.displayName,
            }));
            setUserOptions(options);
        }
    }, [users, usersIsLoading]);

    const onSubmit: SubmitHandler<CreatePresenceInput> = async (data: CreatePresenceInput) => {
        try {
            if (id)
                await updatePresence({id, data: data}).unwrap()
            else
                await createPresence({...data, method: "MN"}).unwrap()

            setReset({})
            closeModal()

            toast.success(`Présence ${id ? 'modifiée' : 'enregistrée'}  avec succès !`);
        } catch (error) {
            toast.error("Erreur lors de l'envoi du formulaire");
        }
    }

    return (
        <Form<CreatePresenceInput>
            validationSchema={createPresenceSchema}
            resetValues={reset}
            onSubmit={onSubmit}
            useFormProps={{
                mode: 'onChange',
                defaultValues: item,
            }}
            className="grid grid-cols-1 gap-6 p-6 @container md:grid-cols-2 [&_.rizzui-input-label]:font-medium [&_.rizzui-input-label]:text-gray-900"
        >
            {({register, control, formState: {errors}}) => (
                <>
                    <div className="col-span-full flex items-center justify-between">
                        <Title as="h4" className="font-semibold">
                            {id ? 'Modifier présence' : 'Nouvelle présence'}
                        </Title>
                        <ActionIcon size="sm" variant="text" onClick={closeModal}>
                            <PiXBold className="h-auto w-5"/>
                        </ActionIcon>
                    </div>

                    {!id && (
                        <Controller
                            control={control}
                            name="user"
                            render={({field: {value, onChange}}) => (
                                <Select
                                    label="Agent"
                                    placeholder="Sélectionner un agent"
                                    searchByKey='label'
                                    labelClassName="text-gray-900"
                                    options={userOptions}
                                    value={userOptions.find(option => option.value === value) || null}
                                    onChange={(selectedOption) => onChange(selectedOption)}
                                    getOptionValue={(option) => option.value}
                                    error={errors?.user?.message as string}
                                    className="col-span-full"
                                />
                            )}
                        />
                    )}

                    <Textarea
                        label="Notes"
                        {...register('notes')}
                        placeholder={"Notes"}
                        className="col-span-full"
                        error={errors.notes?.message}
                    />

                    <div className="col-span-full flex items-center justify-end gap-4">
                        <Button
                            variant="outline"
                            onClick={closeModal}
                            className="w-full @xl:w-auto"
                        >
                            Annuler
                        </Button>
                        <Button
                            type="submit"
                            isLoading={isLoading || isLoadingUpdate}
                            className="w-full @xl:w-auto"
                        >
                            {id ? "Modifier" : "Enregistrer"}
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
