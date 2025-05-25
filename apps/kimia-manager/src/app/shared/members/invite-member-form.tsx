'use client';

import {useEffect, useState} from 'react';
import toast from 'react-hot-toast';
import {Controller, SubmitHandler} from 'react-hook-form';
import {Form} from '@core/ui/form';
import {
    ActionIcon,
    Button,
    Input,
    Select,
    Text,
    Textarea,
    Title,
} from 'rizzui';
import cn from '@core/utils/class-names';
import {useModal} from '@/app/shared/modal-views/use-modal';
import {Member} from "@core/types/member";
import {useGetProfilesQuery} from "@core/services/profileQuery";
import {useCreateInvitationMutation} from "@core/services/invitationQuery";
import {PiXBold} from "react-icons/pi";
import {InviteMemberInput, inviteMemberSchema} from "@/validators/invite-member.schema";
import {routes} from "@core/config/routes";
import {useRouter} from "next/navigation";
import {DatePicker} from "@core/ui/datepicker.tsx";

interface EditProfileFormProps {
    className?: string;
    type?: 'Create' | 'Edit';
    data?: Member;
}

export default function InviteMemberForm({data, type = 'Create', className}: EditProfileFormProps) {
    const {closeModal} = useModal();
    const router = useRouter();
    const [reset, setReset] = useState<Record<string, any>>({});
    const [createInvitation, {isLoading}] = useCreateInvitationMutation();
    const {data: profiles} = useGetProfilesQuery({});

    const profileOptions = profiles?.map(profile => ({
        label: profile.label,
        value: profile.id,
    })) || [];

    const defaultValues = {
        email: data?.user?.email ?? 'nephtalinlandu@gmail.com',
        profile: data?.profile?.id ?? '',
        message: '',
        expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000), // 48h from now
    };

    const onSubmit: SubmitHandler<InviteMemberInput> = async (formData) => {
        try {
            // Formatage des données pour l'API
            const invitationData = {
                email: formData.email,
                profile: `api/profiles/${formData.profile}`,
                message: formData.message,
                expiresAt: formData.expiresAt,
            };
            console.log('invitationData', formData);
            
            const response = await createInvitation(invitationData).unwrap();

            if (response) {
                setReset(defaultValues);
                toast.success(
                    <Text as="b" fontWeight="medium" className="first-letter:uppercase">
                        Membre {type === 'Create' ? 'invité' : 'modifié'} avec succès
                    </Text>
                );
                closeModal();
                router.push(routes.members.invitations);
            }
        } catch (err: any) {
            console.error('inviteTeamUser failed: ', err);
            toast.error(
                <Text as="b" fontWeight="medium">
                    {err.data?.message || 'Une erreur est survenue lors de l\'invitation du membre'}
                </Text>
            );
        }
    };

    return (
        <div className={cn('max-w-full rounded-md p-6', className)}>
            <div className="flex items-center justify-between">
                <Title as="h4" className="font-semibold">
                    {type === 'Create' ? 'Inviter un membre' : 'Modifier un membre'}
                </Title>
                <ActionIcon variant="text" onClick={closeModal}>
                    <PiXBold className="h-5 w-5"/>
                </ActionIcon>
            </div>

            <Form<InviteMemberInput>
                onSubmit={onSubmit}
                resetValues={reset}
                useFormProps={{
                    defaultValues,
                    mode: 'onChange'
                }}
                className="mt-6 grid gap-6"
            >
                {({register, control, formState: {errors, isValid}}) => (
                    <>
                        <Input
                            label="Email de l'utilisateur"
                            labelClassName="font-medium text-gray-900 dark:text-white"
                            placeholder="exemple@email.com"
                            type="email"
                            {...register('email')}
                            error={errors.email?.message}
                            disabled={type === 'Edit'}
                        />
                        <Controller
                            control={control}
                            name="profile"
                            render={({field: {value, onChange}}) => (
                                <Select
                                    label="Profile"
                                    inPortal={false}
                                    labelClassName="font-medium text-gray-900 dark:text-white"
                                    dropdownClassName="p-2 gap-1 grid !z-[10] h-auto"
                                    value={value}
                                    onChange={onChange}
                                    options={profileOptions}
                                    getOptionValue={(option) => option.value}
                                    displayValue={(selected) =>
                                        profileOptions.find(option => option.value === selected)?.label ?? ''
                                    }
                                    error={errors?.profile?.message as string}
                                    placeholder="Sélectionner un profile"
                                />
                            )}
                        />
                        <Controller
                            name="expiresAt"
                            control={control}
                            render={({field: {onChange, value}}) => (
                                <DatePicker
                                    label="Date d'expiration"
                                    placeholder="Sélectionner une date"
                                    selected={value}
                                    onChange={onChange}
                                    dateFormat="dd/MM/yyyy"
                                    minDate={new Date()}
                                    error={errors.expiresAt?.message as string}
                                />
                            )}
                        />
                        <Textarea
                            label="Message personnalisé"
                            labelClassName="font-medium text-gray-900 dark:text-white"
                            placeholder="Écrivez un message personnalisé pour l'invitation..."
                            {...register('message')}
                            error={errors.message?.message}
                        />
                        <div className="col-span-full mt-2 flex items-center justify-end gap-4">
                            <Button
                                variant="outline"
                                onClick={closeModal}
                                className="w-24"
                            >
                                Annuler
                            </Button>
                            <Button
                                type="submit"
                                className="w-24"
                                isLoading={isLoading}
                                disabled={isLoading}
                            >
                                {type === 'Create' ? 'Inviter' : 'Modifier'}
                            </Button>
                        </div>
                    </>
                )}
            </Form>
        </div>
    );
}
