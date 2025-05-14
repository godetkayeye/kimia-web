'use client';

import React, {useEffect, useState} from 'react';
import {Controller, SubmitHandler} from 'react-hook-form';
import {ActionIcon, Button, Input, Select, Title} from 'rizzui';
import {Form} from '@core/ui/form';
import {CreateUserInput, createUserSchema} from "@/validators/create-user.schema.ts";
import {updateUserSchema} from "@/validators/update-user.schema.ts";
import {useGetOfficesQuery} from "@/services/officeQuery.ts";
import {useGetProfilesQuery} from "@/services/profileQuery.ts";
import {useCreateUserMutation, useUpdateUserMutation} from "@/services/userQuery.ts";
import {PiXBold} from "react-icons/pi";
import {useModal} from "@shared//modal-views/use-modal.ts";
import toast from "react-hot-toast";

interface Option {
    value: string;
    label: string;
}

export default function Create({id, item}: {
    id?: string;
    item?: CreateUserInput;
}) {
    const {closeModal} = useModal()
    const [createUser, {isLoading}] = useCreateUserMutation()
    const [updateUser, {isLoading: isLoadingUpdate}] = useUpdateUserMutation()
    const {data: profiles, isLoading: profilesIsLoading} = useGetProfilesQuery({})
    const {data: offices, isLoading: officesIsLoading} = useGetOfficesQuery({})
    const [profileOptions, setProfileOptions] = useState<Option[]>([])
    const [officeOptions, setOfficeOptions] = useState<Option[]>([])
    const [reset, setReset] = useState({})

    useEffect(() => {
        if (profiles && profiles.length > 0) {
            const options = profiles.map((profile: any) => ({
                value: `api/profiles/${profile.id}`,
                label: profile.label,
            }));
            setProfileOptions(options)
        }
    }, [profiles, profilesIsLoading])

    useEffect(() => {
        if (offices && offices.length > 0) {
            const options = offices.map((office: any) => ({
                value: `api/offices/${office.id}`,
                label: office.label,
            }));
            setOfficeOptions(options)
        }
    }, [offices, officesIsLoading])

    const onSubmit: SubmitHandler<CreateUserInput> = async (data: CreateUserInput) => {
        try {
            if (id)
                await updateUser({id, data: data}).unwrap()
            else
                await createUser(data).unwrap()

            setReset({})
            closeModal()

            toast.success(`Utilisateur ${id ? 'modifié' : 'créé'} avec succès !`)
        } catch (error) {
            toast.error(`Erreur lors de l'envoi du formulaire`)
        }
    }

    return (
        <Form<CreateUserInput>
            validationSchema={id ? updateUserSchema : createUserSchema}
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
                            {id ? "Membre" : "Enregistrer"} un membre
                        </Title>
                        <ActionIcon size="sm" variant="text" onClick={closeModal}>
                            <PiXBold className="h-auto w-5"/>
                        </ActionIcon>
                    </div>
                    <Input
                        label="Nom"
                        {...register('lastName')}
                        error={errors.lastName?.message}
                    />
                    <Input
                        label="Post-nom"
                        {...register('postName')}
                        error={errors.postName?.message}
                    />
                    <Input
                        label="Prénom"
                        {...register('firstName')}
                        error={errors.firstName?.message}
                    />
                    <Input
                        label="N° de téléphone"
                        {...register('phone')}
                        error={errors.phone?.message}
                    />
                    {!id && (
                        <Input
                            label="Email"
                            {...register('email')}
                            error={errors.email?.message}
                            className="col-span-full"
                        />
                    )}
                    <Controller
                        control={control}
                        name="profile"
                        render={({field: {value, onChange}}) => (
                            <Select
                                options={profileOptions}
                                value={profileOptions.find(option => option.value === value) || null}
                                onChange={(selectedOption) => onChange(selectedOption)}
                                label="Profile"
                                labelClassName="text-gray-900"
                                dropdownClassName="!z-[1] h-auto"
                                className="col-span-full"
                                getOptionValue={(option: any) => option.value}
                            />
                        )}
                    />
                    <Controller
                        control={control}
                        name="office"
                        render={({field: {value, onChange}}) => (
                            <Select
                                options={officeOptions}
                                value={officeOptions.find(option => option.value === value) || null}
                                onChange={(selectedOption) => onChange(selectedOption)}
                                label="Département"
                                labelClassName="text-gray-900"
                                dropdownClassName="!z-[1] h-auto"
                                className="col-span-full"
                                getOptionValue={(option: any) => option.value}
                            />
                        )}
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
