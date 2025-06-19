'use client'

import { useState, useEffect } from 'react'
import { Text } from 'rizzui'
import { useRouter } from 'next/navigation'
import cn from '@core/utils/class-names'
import { FormProvider, useForm } from 'react-hook-form'
import { useGetDepartmentsQuery } from '@core/services/departmentQuery'
import { useGetProfilesQuery } from '@core/services/profileQuery'
import { useCreateMemberMutation, useGetMemberQuery, useUpdateMemberMutation } from '@core/services/memberQuery'
import { CreateMemberDto, Member, MemberStatus } from '@core/types/member'
import { CreateMemberInput, createMemberSchema } from '@/validators/create-member.schema'
import { UpdateMemberInput, updateMemberSchema } from '@/validators/update-member.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'


import { LAYOUT_OPTIONS } from '@core/config/enums'
import { useLayout } from '@/layouts/use-layout'
import FormFooter from '@core/components/form-footer'
import { Element } from 'react-scroll'
import FormNav from './form-nav'
import PersonalInfoForm from '@shared/members/create-edit/personal-info-form'
import ProfessionalInfoForm from '@shared/members/create-edit/professional-info-form'
import AdditionalInfoForm from '@shared/members/create-edit/additional-info-form'
import ContractualInfoForm from '@shared/members/create-edit/contractual-info-form'
import PermissionsInfoForm from './permissions-info-form'
import { routes } from '@core/config/routes'
import { LoadingSpinner } from '@/layouts/loading-spinner'
import { useTranslations } from 'next-intl'
import { Option } from '@core/types'
import useOrganization from '@/hooks/use-organization'

export interface CreateMemberFormProps {
    id?: string;
    member?: Member;
    className?: string;
}

export const getSixMonthsFromNow = () => {
    const date = new Date()
    date.setMonth(date.getMonth() + 6)
    return date
}

export const FormParts = {
    GeneralInfo: 'general-info',
    ProfessionalInfo: 'professional-info',
    ContractualInfo: 'contractual-info',
    PermissionsInfo: 'permissions-info',
    AdditionalInfo: 'additional-info'
} as const

export default function CreateEditMember({ id, className }: CreateMemberFormProps) {
    const t = useTranslations('member')
    const tCommon = useTranslations('common')
    const { layout } = useLayout()
    const [isLoading, setLoading] = useState(false)
    const { organization } = useOrganization()
    const router = useRouter()

    // @ts-ignore
    const { data: member, isLoading: isLoadingMember } = useGetMemberQuery(id, {
        skip: !id // Skip la requête si id n'existe pas
    })

    // States
    const [skills, setSkills] = useState<string[]>([])
    const [certifications, setCertifications] = useState<string[]>([])
    const [tags, setTags] = useState<string[]>([])
    const [profileOptions, setProfileOptions] = useState<Option[]>([])
    const [departmentOptions, setDepartmentOptions] = useState<Option[]>([])
    const [selectedProfile, setSelectedProfile] = useState<Option | null>(null)
    const [selectedDepartment, setSelectedDepartment] = useState<Option | null>(null)

    // Queries et Mutations
    const { data: departments } = useGetDepartmentsQuery({})
    const { data: profiles } = useGetProfilesQuery({})
    const [createMember] = useCreateMemberMutation()
    const [updateMember] = useUpdateMemberMutation()

    // Initialiser le formulaire avec des valeurs par défaut
    const methods = useForm<CreateMemberInput | UpdateMemberInput | any>({
        defaultValues: id ? {
            ...member,
            profile: member?.profile?.id || null,
            department: member?.department?.id || null,
            country: member?.country || organization?.country || 'CD'
        } : {
            startDate: new Date(),
            endDate: getSixMonthsFromNow(),
            status: MemberStatus.ACTIVE,
            country: organization?.country || 'CD',
            firstname: 'Test User',
            lastname: 'Test Last',
            email: 'test@example.com',
            phone: '+243123456789',
            workEmail: 'test@example.com',
            workPhone: '+243123456789',
            /*salary: 1000,
            skills: ['JavaScript', 'React'],
            certifications: ['AWS Certified'],
            tags: ['frontend']*/
        },
        resolver: zodResolver(id ? updateMemberSchema : createMemberSchema)
    })

    // Mettre à jour le formulaire quand les données du membre sont chargées
    useEffect(() => {
        if (member) {
            console.log('Données du membre chargées:', member)

            // Mettre à jour les états
            setSkills(member.skills || [])
            setCertifications(member.certifications || [])
            setTags(member.tags || [])

            // Mettre à jour les sélections
            if (member.profile) {
                setSelectedProfile({
                    value: member.profile.id,
                    label: member.profile.label
                })
            }

            if (member.department) {
                setSelectedDepartment({
                    value: member.department.id,
                    label: member.department.name
                })
            }

            // Préparer les valeurs pour le formulaire
            const formValues = {
                ...member,
                profile: member.profile?.id,
                department: member.department?.id,
                user: {
                    ...member.user,
                    photo: member.photo || null
                },
                startDate: member.startDate ? new Date(member.startDate) : undefined,
                endDate: member.endDate ? new Date(member.endDate) : undefined
            }

            console.log('Valeurs du formulaire initialisées:', formValues)

            // Réinitialiser le formulaire avec les nouvelles valeurs
            methods.reset(formValues)
        }
    }, [member, methods])

    useEffect(() => {
        if (departments) {
            setDepartmentOptions(
                departments.map((dept) => ({
                    value: dept.id,
                    label: dept.name
                }))
            )
        }
    }, [departments])

    useEffect(() => {
        if (profiles) {
            setProfileOptions(
                profiles.map((profile: any) => ({
                    value: profile.id.toString(),
                    label: profile.label
                }))
            )
        }
    }, [profiles])

    const onSubmit = async (data: CreateMemberInput | UpdateMemberInput) => {
        setLoading(true)
        try {
            // Préparer les données communes pour création et mise à jour
            const preparedData = {
                ...data,
                skills,
                certifications,
                tags,
                profile: data.profile ? `/api/profiles/${data.profile}` : null,
                department: data.department ? `/api/departments/${data.department}` : null,
                manager: data.manager ? `/api/members/${data.manager}` : null,
                currency: data.currency ? `/api/currencies/${data.currency}` : null
            }

            // Nettoyer les données
            const cleanedData = Object.fromEntries(
                Object.entries(preparedData)
                    .filter(([key, value]) => 
                        value !== undefined && 
                        !['photo', 'photoFile', 'createdAt', 'updatedAt', 'id', 'user'].includes(key)
                    )
                    .map(([key, value]) => {
                        // Formater les dates
                        if (value instanceof Date) {
                            return [key, value.toISOString().split('T')[0]]
                        }
                        // Formater les chaînes
                        if (typeof value === 'string') {
                            return [key, value.trim()]
                        }
                        // Formater les tableaux
                        if (Array.isArray(value)) {
                            return [key, value.map(item => 
                                typeof item === 'string' ? item.trim() : item
                            )]
                        }
                        return [key, value]
                    })
            )

            console.log('Données formatées pour l\'envoi:', cleanedData)

            if (id) {
                // Mise à jour
                await updateMember({
                    id,
                    data: cleanedData
                }).unwrap()

                toast.success(<Text as="b">{t('notifications.updated')}</Text>)
                router.push(routes.members.view(id))
            } else {
                // Création
                await createMember(cleanedData).unwrap()

                toast.success(<Text as="b">{t('notifications.created')}</Text>)
                router.push(routes.members.list)
            }
        } catch (error) {
            console.error('Erreur détaillée:', error)
            // @ts-ignore
            const errorMessage = error.data?.detail || error.message || tCommon('errors.unknown')
            toast.error(
                <Text as="b">
                    {id ? t('errors.update') : t('errors.create')}: {errorMessage}
                </Text>
            )
        } finally {
            setLoading(false)
        }
    }

    // Afficher un spinner pendant le chargement des données du membre
    if (id && isLoadingMember) {
        return <LoadingSpinner />
    }

    const menuItems = [
        {
            label: t('sections.generalInfo'),
            value: FormParts.GeneralInfo
        },
        {
            label: t('sections.professionalInfo'),
            value: FormParts.ProfessionalInfo
        },
        {
            label: t('sections.contractualInfo'),
            value: FormParts.ContractualInfo
        },
        {
            label: t('sections.permissions'),
            value: FormParts.PermissionsInfo
        },
        {
            label: t('sections.additionalInfo'),
            value: FormParts.AdditionalInfo
        }
    ]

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
                            <PersonalInfoForm isEditing={!!id} />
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
                                className={'col-span-full'}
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
                        isLoading={isLoading || isLoadingMember}
                        submitBtnText={id ? t('buttons.update') : t('buttons.create')}
                    />
                </form>
            </FormProvider>
        </div>
    )
}
