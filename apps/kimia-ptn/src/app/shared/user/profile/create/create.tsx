'use client';

import React, {useEffect, useState} from 'react';
import {Controller, SubmitHandler} from 'react-hook-form';
import {ActionIcon, Button, Checkbox, Input, MultiSelect, Title} from 'rizzui';
import {useGetPermissionsQuery, useCreateProfileMutation, useUpdateProfileMutation,} from "@/services/profileQuery.ts";
import {CreateInput, createSchema} from "@/validators/create-profile.schema.ts";
import {useModal} from "@shared//modal-views/use-modal.ts";
import {PiXBold} from "react-icons/pi";
import {Form} from "@core/ui/form.tsx";
import toast from "react-hot-toast";

interface Option {
    value: string;
    label: string;
}

export default function Create({id, item}: {
    id?: string;
    item?: CreateInput;
}) {
    const {closeModal} = useModal()
    const [createProfile, {isLoading}] = useCreateProfileMutation()
    const [updateProfile, {isLoading: isUpdateLoading}] = useUpdateProfileMutation()
    const {data: permissions, isLoading: permissionsIsLoading} = useGetPermissionsQuery()
    const [permissionOptions, setPermissionOptions] = useState<Option[]>([])
    const [reset, setReset] = useState({})

    useEffect(() => {
        if (permissions && permissions.length > 0) {
            const options = permissions.map((permission: any) => ({
                value: permission.role,
                label: permission.label,
            }))
            setPermissionOptions(options)
        }
    }, [permissions, permissionsIsLoading])

    const onSubmit: SubmitHandler<CreateInput> = async (data: CreateInput) => {
        try {
            if (id)
                await updateProfile({id, data: data}).unwrap()
            else
                await createProfile(data).unwrap()

            setReset({})
            closeModal()

            toast.success(`Profile ${id ? 'modifié' : 'créé'} avec succès !`)
        } catch (error) {
            toast.error(`Erreur lors de l'envoi du formulaire`)
        }
    }

    return (
        <Form<CreateInput>
            validationSchema={createSchema}
            resetValues={reset}
            onSubmit={onSubmit}
            useFormProps={{
                mode: 'onChange',
                defaultValues: item,
            }}
            className="flex flex-grow flex-col gap-6 p-6 @container [&_.rizzui-input-label]:font-medium [&_.rizzui-input-label]:text-gray-900"
        >
            {({register, control, formState: {errors}}) => (
                <>

                    <div className="flex items-center justify-between">
                        <Title as="h4" className="font-semibold">
                            {id ? "Modifier" : "Créer"} un profile
                        </Title>
                        <ActionIcon size="sm" variant="text" onClick={closeModal}>
                            <PiXBold className="h-auto w-5"/>
                        </ActionIcon>
                    </div>
                    <Input
                        label="Label"
                        {...register('label')}
                        error={errors.label?.message}
                        className="col-span-full"
                    />
                    <Controller
                        control={control}
                        name="permissions"
                        render={({field: {value, onChange}}) => (
                            <MultiSelect
                                label="Permissions"
                                placeholder="Sélectionner les permissions"
                                value={value}
                                options={permissionOptions}
                                onChange={onChange}
                                error={errors?.permissions?.message as string}
                                searchable
                                className="col-span-full"
                            />
                        )}
                    />
                    <Controller
                        name="active"
                        control={control}
                        render={({field: {value, onChange}}) => (
                            <Checkbox
                                value={`${value}`}
                                checked={value}
                                onChange={onChange}
                                label="Rendre le profil actif"
                                className="col-span-full"
                            />
                        )}
                    />

                    <div className="flex items-center justify-end gap-4">
                        <Button
                            variant="outline"
                            onClick={closeModal}
                            className="w-full @xl:w-auto"
                        >
                            Annuler
                        </Button>
                        <Button
                            type="submit"
                            isLoading={isLoading || isUpdateLoading}
                            className="w-full @xl:w-auto"
                        >
                            {id ? "Modifier" : "Créer"}
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
