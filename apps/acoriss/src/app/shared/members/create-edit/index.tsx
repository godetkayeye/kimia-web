'use client';

import {useState, useEffect} from 'react';
import {Text} from 'rizzui';
import {useRouter} from 'next/navigation';
import cn from "@/utils/class-names";
import {FormProvider, useForm} from 'react-hook-form';
import {useGetDepartmentsQuery} from "@/services/departmentsQuery";
import {useGetProfilesQuery} from "@/services/profileQuery";
import {useCreateMemberMutation, useUpdateMemberMutation} from "@/services/membersQuery";
import {Member} from "@/types/member";
import {CreateMemberInput, createMemberSchema} from "@/validators/create-member.schema";
import {UpdateMemberInput, updateMemberSchema} from "@/validators/update-member.schema";
import {zodResolver} from '@hookform/resolvers/zod';
import toast from "react-hot-toast";
import {jsonToFormData} from "@/utils/form";
import {CreateMemberFormProps, defaultValues, Option} from '../member.types';
import {LAYOUT_OPTIONS} from "@/config/enums";
import {useLayout} from "@/layouts/use-layout";
import FormFooter from "@core/components/form-footer";
import {Element} from "react-scroll";
import FormNav from "./form-nav";
import PersonalInfoForm from "@shared//members/create-edit/personal-info-form";
import ProfessionalInfoForm from "@shared//members/create-edit/professional-info-form";
import AdditionalInfoForm from "@shared//members/create-edit/additional-info-form";
import ContractualInfoForm from "@shared//members/create-edit/contractual-info-form";
import PermissionsInfoForm from "./permissions-info-form";
import {routes} from "@/config/routes.ts";

export const FormParts = {
    GeneralInfo: 'general-info',
    ProfessionalInfo: 'professional-info',
    ContractualInfo: 'contractual-info',
    PermissionsInfo: 'permissions-info',
    AdditionalInfo: 'additional-info',
} as const;

const menuItems: { label: string; value: string }[] = [
    {
        label: 'Informations générales',
        value: FormParts.GeneralInfo,
    },
    {
        label: 'Informations professionnelles',
        value: FormParts.ProfessionalInfo,
    },
    {
        label: 'Informations contractuelles',
        value: FormParts.ContractualInfo,
    },
    {
        label: 'Permissions',
        value: FormParts.PermissionsInfo,
    },
    {
        label: 'Informations additionnelles',
        value: FormParts.AdditionalInfo,
    },
];

export default function CreateEditMemberPage({id, member, className}: CreateMemberFormProps) {
    const {layout} = useLayout();
    const [isLoading, setLoading] = useState(false);
    const router = useRouter();

    // States
    const [skills, setSkills] = useState<string[]>(member?.skills || []);
    const [certifications, setCertifications] = useState<string[]>(member?.certifications || []);
    const [tags, setTags] = useState<string[]>(member?.tags || []);
    const [profileOptions, setProfileOptions] = useState<Option[]>([]);
    const [departmentOptions, setDepartmentOptions] = useState<Option[]>([]);
    const [selectedProfile, setSelectedProfile] = useState<Option | null>(
        member?.profile ? {
            value: member.profile.id.toString(),
            label: member.profile.label
        } : null
    );
    const [selectedDepartment, setSelectedDepartment] = useState<Option | null>(
        member?.department ? {
            value: member.department.id.toString(),
            label: member.department.name
        } : null
    );

    // Queries et Mutations
    const {data: departments} = useGetDepartmentsQuery({});
    const {data: profiles} = useGetProfilesQuery({});
    const [createMember] = useCreateMemberMutation();
    const [updateMember] = useUpdateMemberMutation();

    // Préparer les valeurs initiales
    const initialValues = member ? {
        ...defaultValues,
        ...member,
        profile: member.profile?.id.toString(),
        department: member.department?.id.toString(),
        user: {
            ...member.user,
            photo: member.photo || null,
        },
        startDate: member.startDate ? new Date(member.startDate) : undefined,
        endDate: member.endDate ? new Date(member.endDate) : undefined,
    } : defaultValues;

    const methods = useForm<CreateMemberInput | UpdateMemberInput | any>({
        defaultValues: initialValues,
        resolver: zodResolver(id ? updateMemberSchema : createMemberSchema),
    });

    useEffect(() => {
        if (departments) {
            setDepartmentOptions(
                departments.map((dept) => ({
                    value: dept.id.toString(),
                    label: dept.name,
                }))
            );
        }
    }, [departments]);

    useEffect(() => {
        if (profiles) {
            setProfileOptions(
                profiles.map((profile) => ({
                    value: profile.id.toString(),
                    label: profile.label,
                }))
            );
        }
    }, [profiles]);

    const onSubmit = async (data: Member) => {
        setLoading(true);
        try {
            console.log('data', data);
            const formattedData = {
                ...data,
                skills,
                certifications,
                tags,
                profile: data.profile ? `/api/profiles/${data.profile}` : null,
                department: data.department ? `/api/departments/${data.department}` : null,

                // Supprimons les champs undefined ou qui ne doivent pas être envoyés
                ...(id && {
                    photo: undefined,
                    createdAt: undefined,
                    updatedAt: undefined,
                    id: undefined
                })
            };

            if (id) {
                // Nettoyons les données pour le PATCH
                const patchData = Object.fromEntries(
                    Object.entries(formattedData).filter(([_, value]) => value !== undefined)
                );

                await updateMember({
                    id,
                    data: patchData
                }).unwrap();
                toast.success(<Text as="b">Membre modifié avec succès</Text>);
                router.push(routes.members.view(id));
            } else {
                const formData = jsonToFormData(formattedData);
                await createMember(formData).unwrap();
                toast.success(<Text as="b">Membre créé avec succès</Text>);
                router.push(routes.members.list);
            }
        } catch (error) {
            console.error('Error:', error);
            toast.error(
                <Text as="b">
                    {id ? "Erreur lors de la modification" : "Erreur lors de la création"}
                </Text>
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="@container">
            <FormNav
                menuItems={menuItems}
                className={cn(layout === LAYOUT_OPTIONS.BERYLLIUM && '2xl:top-[72px]')}
            />
            <FormProvider {...methods}>
                <form
                    className={cn('mt-6', className)}
                    onSubmit={methods.handleSubmit(onSubmit)}
                >
                    <div className="mb-10 grid gap-7 divide-y divide-dashed divide-gray-200 @2xl:gap-9 @3xl:gap-11">
                        <Element name={FormParts.GeneralInfo}>
                            <PersonalInfoForm isEditing={!!id}/>
                        </Element>

                        <Element name={FormParts.ProfessionalInfo}>
                            <ProfessionalInfoForm
                                profileOptions={profileOptions}
                                departmentOptions={departmentOptions}
                                selectedProfile={selectedProfile}
                                selectedDepartment={selectedDepartment}
                                setSelectedProfile={setSelectedProfile}
                                setSelectedDepartment={setSelectedDepartment}
                                isEditing={!!id}
                            />
                        </Element>

                        <Element name={FormParts.ContractualInfo}>
                            <ContractualInfoForm
                                isEditing={!!id}
                            />
                        </Element>

                        <Element name={FormParts.PermissionsInfo}>
                            <PermissionsInfoForm
                                isEditing={!!id}
                                className={"col-span-full"}
                            />
                        </Element>

                        <Element name={FormParts.AdditionalInfo}>
                            <AdditionalInfoForm
                                skills={skills}
                                setSkills={setSkills}
                                certifications={certifications}
                                setCertifications={setCertifications}
                                tags={tags}
                                setTags={setTags}
                            />
                        </Element>
                    </div>

                    <FormFooter
                        isLoading={isLoading}
                        submitBtnText={id ? 'Modifier le membre' : 'Créer le membre'}
                    />
                </form>
            </FormProvider>
        </div>
    );
}