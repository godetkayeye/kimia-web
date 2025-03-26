'use client';

import {useEffect, useState} from 'react';
import {PiXBold} from 'react-icons/pi';
import {Controller, SubmitHandler} from 'react-hook-form';
import {Form} from '@core/ui/form';
import {Input, Button, ActionIcon, Title, MultiSelect} from 'rizzui';
import {
    CreateRoleInput,
    createRoleSchema,
} from '@/validators/create-role.schema';
import {useModal} from '@/app/shared/modal-views/use-modal';
import {useCreateRoleMutation, useGetPermissionsQuery, useUpdateRoleMutation} from "@/services/roleQuery.ts";
import toast from "react-hot-toast";
import {Option} from "@/types";

export default function CreateRole({id, role}: {
    id?: string;
    role?: CreateRoleInput
}) {
    const {closeModal} = useModal();
    const [createRole, {isLoading}] = useCreateRoleMutation();
    const [updateRole, {isLoading: isUpdateLoading}] = useUpdateRoleMutation();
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

    const onSubmit: SubmitHandler<CreateRoleInput> = async (data) => {
        try {
            if (id)
                await updateRole({id, data: data})
            else
                await createRole(data).unwrap();

            toast.success('Role created successfully');
            setReset({});
            closeModal();
        } catch (err) {
            toast.error('Could not create role');
        }
    };

    return (
        <Form<CreateRoleInput>
            resetValues={reset}
            onSubmit={onSubmit}
            useFormProps={{
                mode: 'onChange',
                defaultValues: role,
            }}
            validationSchema={createRoleSchema}
            className="flex flex-grow flex-col gap-6 p-6 @container [&_.rizzui-input-label]:font-medium [&_.rizzui-input-label]:text-gray-900"
        >
            {({register, control, watch, formState: {errors}}) => (
                <>
                    <div className="flex items-center justify-between">
                        <Title as="h4" className="font-semibold">
                            {id ? 'Modifier' : 'Créer'} un rôle
                        </Title>
                        <ActionIcon size="sm" variant="text" onClick={closeModal}>
                            <PiXBold className="h-auto w-5"/>
                        </ActionIcon>
                    </div>
                    <Input
                        label="Nom"
                        {...register('name')}
                        error={errors.name?.message}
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
                            {id ? 'Modifier' : 'Créer'}
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
