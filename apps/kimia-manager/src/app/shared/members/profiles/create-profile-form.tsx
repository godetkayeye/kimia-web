'use client';

import {useState, useEffect} from 'react';
import {Controller, SubmitHandler} from 'react-hook-form';
import cn from "@core/utils/class-names";
import {Form} from '@core/ui/form';
import {Input, Button, ActionIcon, Title, Text, Textarea, Checkbox, MultiSelect} from 'rizzui';
import {PiX} from 'react-icons/pi';
import {useModal} from '@/app/shared/modal-views/use-modal';
import toast from 'react-hot-toast';
import {useCreateProfileMutation, useGetPermissionsQuery} from '@core/services/profileQuery';
import {profileFormSchema, type ProfileFormInput, defaultValues} from '@/validators/profile.schema';

export interface PermissionOption {
    label: string;
    value: string;
}

interface CreateProfileFormProps {
    className?: string;
}

export default function CreateProfileForm({className}: CreateProfileFormProps) {
    const {closeModal} = useModal();
    const [createProfile, {isLoading}] = useCreateProfileMutation();
    const {data: permissions, isLoading: isLoadingPermissions} = useGetPermissionsQuery();
    const [reset, setReset] = useState({});

    const permissionOptions = permissions?.map(permission => ({
        label: permission.label,
        value: permission.id,
    })) || [];

    const onSubmit: SubmitHandler<ProfileFormInput> = async (data) => {
        try {
            const response = await createProfile(data).unwrap();
            toast.success(
                <Text>Profile créé avec succès</Text>
            );
            setReset(defaultValues);
            closeModal();
        } catch (error) {
            console.error('Erreur lors de la création du profile:', error);
            toast.error(
                <Text>Une erreur est survenue lors de la création du profile</Text>
            );
        }
    };

    return (
        <div className={cn(className, "m-auto w-full rounded-md p-6")}>
            <div className="flex items-center justify-between">
                <Title as="h3">Créer un profile</Title>
                <ActionIcon variant="text" onClick={() => closeModal()}>
                    <PiX className="h-5 w-5"/>
                </ActionIcon>
            </div>

            <Form<ProfileFormInput>
                validationSchema={profileFormSchema}
                resetValues={reset}
                onSubmit={onSubmit}
                useFormProps={{
                    defaultValues,
                }}
                className="mt-6 grid gap-6"
            >
                {({register, control, formState: {errors}}) => (
                    <>
                        <Input
                            label="Nom *"
                            placeholder="Nom du profile"
                            {...register('label')}
                            error={errors.label?.message}
                        />
                        <Controller
                            name="permissions"
                            control={control}
                            render={({field: {value, onChange}}) => (
                                <MultiSelect
                                    label="Permissions"
                                    placeholder="Sélectionner les permissions"
                                    options={permissionOptions}
                                    value={value}
                                    onChange={onChange}
                                    error={errors.permissions?.message}
                                />
                            )}
                        />
                        <Controller
                            name="isActive"
                            control={control}
                            render={({field: {value, onChange}}) => (
                                <Checkbox
                                    value={`${value}`}
                                    checked={value}
                                    onChange={onChange}
                                    label="Rendre actif le profil"
                                    className="col-span-full"
                                />
                            )}
                        />

                        <Textarea
                            label="Description"
                            placeholder="Description du profile"
                            {...register('description')}
                            error={errors.description?.message}
                        />

                        <div className="flex items-center justify-end gap-4">
                            <Button
                                variant="outline"
                                onClick={closeModal}
                                className="w-full @sm:w-auto"
                            >
                                Annuler
                            </Button>
                            <Button
                                type="submit"
                                isLoading={isLoading}
                                className="w-full @sm:w-auto"
                            >
                                Créer
                            </Button>
                        </div>
                    </>
                )}
            </Form>
        </div>
    );
}