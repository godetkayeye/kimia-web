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
import {Member} from "@/types/member";
import {useGetProfilesQuery} from "@/services/profileQuery.ts";
import {useCreateInvitationMutation} from "@/services/invitationsQuery";
import {PiXBold} from "react-icons/pi";
import {InviteMemberInput, inviteMemberSchema} from "@/validators/invite-member.schema.ts";
import {routes} from "@/config/routes.ts";
import {useRouter} from "next/navigation";

interface EditProfileFormProps {
    className?: string;
    type?: 'Create' | 'Edit';
    data?: Member;
}

const initialValues = {
    email: '',
    profile: '',
    message: '',
    expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString().split('T')[0], // 48h from now
};

interface ProfileOption {
    value: string;
    label: string;
}

type FormInputType = InviteMemberInput;

export default function InviteMemberForm({data, type = 'Create', className}: EditProfileFormProps) {
    const {closeModal} = useModal();
    const [profileList, setProfileList] = useState<ProfileOption[]>([]);
    const [reset, setReset] = useState<Record<string, any>>({});
    const [createInvitation, {isLoading}] = useCreateInvitationMutation();
    const {data: profiles, isLoading: profilesIsLoading} = useGetProfilesQuery({});
    const router = useRouter();

    const validationSchema = inviteMemberSchema;

    useEffect(() => {
        if (profiles && profiles.length > 0) {
            const p = profiles.map((profile: any) => ({
                value: `api/profiles/${profile.id}`,
                label: profile.label,
            }));
            setProfileList(p);
        }
    }, [profiles, profilesIsLoading]);

    const onSubmit: SubmitHandler<FormInputType> = async (data: any) => {
        try {
            const response = await createInvitation(data).unwrap();

            if (response) {
                setReset(initialValues);
                toast.success(
                    <Text as="b" fontWeight="medium" className="first-letter:uppercase">
                        Membre {type === 'Create' ? 'invité' : 'modifié'} avec succès
                    </Text>
                );
                closeModal();
                router.push(routes.members.invitations);
            }
        } catch (err) {
            console.error('inviteTeamUser failed: ', err);
            toast.error(
                <Text as="b" fontWeight="medium">
                    Une erreur est survenue lors de l'invitation du membre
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

            <Form<FormInputType>
                onSubmit={onSubmit}
                resetValues={reset}
                validationSchema={validationSchema}
                useFormProps={{
                    defaultValues: {
                        email: data?.user?.email ?? '',
                        profile: data?.profile ? `api/profiles/${data.profile.id}` : '',
                        message: '',
                        expiresAt: initialValues.expiresAt,
                    },
                }}
                className="mt-6 grid gap-6"
            >
                {({register, control, formState: {errors}}) => (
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
                                    options={profileList}
                                    getOptionValue={(option) => option.value}
                                    displayValue={(selected: string) =>
                                        profileList.find((r) => r.value === selected)?.label ?? ''
                                    }
                                    error={errors?.profile?.message as string}
                                    placeholder="Sélectionner un profile"
                                />
                            )}
                        />
                        <Input
                            label="Date d'expiration"
                            labelClassName="font-medium text-gray-900 dark:text-white"
                            type="date"
                            min={new Date().toISOString().split('T')[0]}
                            {...register('expiresAt')}
                            error={errors.expiresAt?.message}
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
