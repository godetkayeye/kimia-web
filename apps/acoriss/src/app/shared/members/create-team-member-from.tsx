'use client';

import {useEffect, useState} from 'react';
import toast from 'react-hot-toast';
import {PiXBold} from 'react-icons/pi';
import {Controller, SubmitHandler} from 'react-hook-form';
import {Form} from '@core/ui/form';
import {Button, ActionIcon, Select, Title, Text, Input, cn} from 'rizzui';
import {useModal} from '@/app/shared/modal-views/use-modal';
import {
    CreateTeamMemberInput,
    createTeamMemberSchema,
} from '@/validators/create-team-member.schema';
import {useGetRolesQuery} from "@/services/roleQuery.ts";
import {useInviteTeamUserMutation} from "@/services/teamQuery.ts";
import {TeamMember} from "@/types";

interface EditProfileFormProps {
    className?: string;
    type?: 'Create' | 'Edit';
    data?: TeamMember;
}

const initialValues = {
    email: '',
    role: '',
};

interface RoleOption {
    value: string;
    label: string;
}

type FormInputType = CreateTeamMemberInput;

export default function CreateTeamMemberForm({data, type = 'Create', className}: EditProfileFormProps) {
    const {closeModal} = useModal();
    const [roleList, setRoleList] = useState<RoleOption[]>([]);
    const [reset, setReset] = useState<Record<string, any>>({});
    const {data: roles, isLoading: rolesIsLoading, error: rolesError} = useGetRolesQuery({});
    const [inviteTeamUser, {isLoading, error}] = useInviteTeamUserMutation();

    const validationSchema = createTeamMemberSchema;

    useEffect(() => {
        if (roles && roles.length > 0) {
            const r = roles.map((role: any) => ({
                value: `api/roles/${role.id}`,
                label: role.name,
            }));
            setRoleList(r);
        }
    }, [roles, rolesIsLoading]);

    const onSubmit: SubmitHandler<FormInputType> = async (data) => {
        try {
            const response = await inviteTeamUser(data).unwrap();

            if (response) {
                setReset(initialValues);
                toast.success(
                    <Text as="b" fontWeight="medium" className="first-letter:uppercase">
                        Membre {type === 'Create' ? 'invité' : 'modifié'} avec succès
                    </Text>
                );
                closeModal();
            }
        } catch (err) {
            console.error('inviteTeamUser failed: ', err);
        }
    };

    return (
        <div className={cn('max-w-full rounded-md p-6', className)}>
            <div className="flex items-center justify-between">
                <Title as="h4" className="font-semibold">
                    {type === 'Create' ? 'Créer un membre' : 'Modifier un membre'}
                </Title>
                <ActionIcon variant="text" onClick={closeModal}>
                    <PiXBold className="h-5 w-5"/>
                </ActionIcon>
            </div>

            <Form<FormInputType>
                onSubmit={onSubmit}
                resetValues={reset}
                validationSchema={validationSchema}
                useFormProps={{
                    defaultValues: {
                        email: data?.user?.email ?? '',
                        role: `api/roles/${data?.role?.id}`,
                    },
                }}
                className="mt-6 grid gap-6"
            >
                {({register, control, formState: {errors}}) => (
                    <>
                        <Input
                            label="Email de l'utilisateur"
                            labelClassName="font-medium text-gray-900 dark:text-white"
                            type="email"
                            {...register('email')}
                            error={errors.email?.message}
                            disabled={type == 'Edit'}
                        />
                        <Controller
                            control={control}
                            name="role"
                            render={({field: {value, onChange}}) => (
                                <Select
                                    label="Rôle"
                                    inPortal={false}
                                    labelClassName="font-medium text-gray-900 dark:text-white"
                                    dropdownClassName="p-2 gap-1 grid !z-[10] h-auto"
                                    value={value}
                                    onChange={onChange}
                                    options={roleList}
                                    getOptionValue={(option) => option.value}
                                    displayValue={(selected: string) => roleList.find((r) => r.value === selected)?.label ?? ''}
                                    error={errors?.role?.message as string}
                                />
                            )}
                        />
                        <div className="col-span-full mt-2 flex items-center justify-end">
                            <Button type="submit" className="capitalize" isLoading={isLoading}>
                                {type === 'Create' ? 'Créer' : 'Modifier'}
                            </Button>
                        </div>
                    </>
                )}
            </Form>
        </div>
    );
}
