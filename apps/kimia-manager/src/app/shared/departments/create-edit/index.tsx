'use client'

import { FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import cn from '@core/utils/class-names'
import { useRouter } from 'next/navigation'
import { routes } from '@core/config/routes'
import { CreateDepartmentInput, createDepartmentSchema } from '@core/validators/create-department.schema'
import { ActionsSettings } from '@shared/departments/create-edit/actions-settings'
import { toast } from 'react-hot-toast'
import { useCreateDepartmentMutation, useUpdateDepartmentMutation } from '@core/services/departmentQuery'
import { useTranslations } from 'next-intl'
import { Element } from 'react-scroll'
import FormNav, { formParts } from './form-nav'
import { LAYOUT_OPTIONS } from '@core/config/enums'
import FormFooter from '@core/components/form-footer'
import DeliverySettings from './delivery-settings'
import GeneralInfo from './general-info'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLayout } from '@/layouts/use-layout'
import { Department } from '@core/types/department'
import ConfigurationSettings from '@shared/departments/create-edit/configuration-settings'

export default function CreateEditDepartment({ id, item, isModalView = false, className }: {
    id?: string;
    isModalView?: boolean;
    item?: Department;
    className?: string;
}) {
    const t = useTranslations()
    const router = useRouter()
    const { layout } = useLayout()
    const [createDepartment, { isLoading }] = useCreateDepartmentMutation()
    const [updateDepartment, { isLoading: isLoadingUpdate }] = useUpdateDepartmentMutation()

    const methods = useForm<CreateDepartmentInput>({
        resolver: zodResolver(createDepartmentSchema),
        mode: 'onSubmit', // Ajout du mode onChange pour validation en temps réel
        defaultValues: {
            name: item?.name || '',
            description: item?.description || '',
            isActive: item?.isActive ?? true,
            parent: item?.parent?.id || null,
            departmentType: item?.departmentType?.id || null,
            isBookable: item?.isBookable ?? false,
            refSyntax: item?.refSyntax || '',  // Changé null en chaîne vide
            refCounter: item?.refCounter || null,
            defaultStockAlertThreshold: item?.defaultStockAlertThreshold || null,
            hasCustomDeliveryFees: item?.hasCustomDeliveryFees ?? false,
            baseDeliveryFee: item?.baseDeliveryFee || null,
            deliveryFeeMethod: item?.deliveryFeeMethod || null,
            deliveryConfig: item?.deliveryConfig || {},
            deliveryZones: item?.deliveryZones || [],
            specificActions: item?.specificActions || []
        }
    })

    const onSubmit: SubmitHandler<CreateDepartmentInput> = async (data) => {
        try {
            const formattedData = {
                ...data,
                departmentType: data.departmentType ? `/api/department_types/${data.departmentType}` : null,
                parent: data.parent ? `/api/departments/${data.parent}` : null
            }

            console.log('Formulaire soumis avec les données:', formattedData); // Log pour débogage

            if (id) {
                // Correction du format des données pour updateDepartment
                await updateDepartment({
                    id,
                    data: formattedData
                }).unwrap();
            } else {
                await createDepartment(formattedData).unwrap();
            }

            toast.success(id
                ? t('department.notifications.updated')
                : t('department.notifications.created')
            )
            router.push(routes.departments.list)
        } catch (error) {
            console.error('Erreur lors de l\'envoi du formulaire: ', error)
            // @ts-ignore
            toast.error(t('common.errors.formSubmission') + `: ${error.data?.detail || error}`)
        }
    }

    // Composants à afficher pour chaque partie du formulaire
    const MAP_STEP_TO_COMPONENT: Record<string, React.ComponentType<any>> = {
        [formParts.generalInfo]: GeneralInfo,
        [formParts.deliverySettings]: DeliverySettings,
        [formParts.actions]: ActionsSettings,
        [formParts.configuration]: ConfigurationSettings,
    }

    return (
        <div className="@container">
            <FormNav
                className={cn(
                    layout === LAYOUT_OPTIONS.BERYLLIUM && 'z-[999] 2xl:top-[72px]'
                )}
            />
            <FormProvider {...methods}>
                <form
                    onSubmit={methods.handleSubmit(onSubmit)}
                    className={cn(
                        'relative z-[19] [&_label.block>span]:font-medium',
                        isModalView ? '' : 'mt-6',
                        className
                    )}
                >
                    <div className="mb-10 grid gap-7 divide-y divide-dashed divide-gray-200 @2xl:gap-9 @3xl:gap-11">
                        {Object.entries(MAP_STEP_TO_COMPONENT).map(([key, Component]) => (
                            <Element
                                key={key}
                                name={formParts[key as keyof typeof formParts]}
                                className="pt-7 @2xl:pt-9 @3xl:pt-11 first:pt-0"
                            >
                                <Component className="pt-7 @2xl:pt-9 @3xl:pt-11" />
                            </Element>
                        ))}
                    </div>

                    <FormFooter
                        isLoading={isLoading || isLoadingUpdate}
                        submitBtnText={id
                            ? t('department.actions.update')
                            : t('department.actions.create')
                        }
                    />
                </form>
            </FormProvider>
        </div>
    )
}