'use client'

import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { Element } from 'react-scroll'
import { zodResolver } from '@hookform/resolvers/zod'
import { SubmitHandler, useForm, FormProvider } from 'react-hook-form'
import { Text } from 'rizzui'
import FormFooter from '@core/components/form-footer'
import FormGeneralInfo from './form-general-info'
import cn from '@core/utils/class-names'
import { useLayout } from '@/layouts/use-layout'
import FormBalanceInitial from './form-balance-initial'
import FormNav, { formParts, FormParts } from './form-nav'
import { useCreateBoxMutation, useGetBoxQuery, useUpdateBoxMutation } from '@core/services/boxQuery'
import { boxFormSchema } from '@/validators/create-box.schema'
import { useRouter } from 'next/navigation'
import { routes } from '@core/config/routes'
import { BoxType } from '@core/types/box'
import { LAYOUT_OPTIONS } from '@core/config/enums'
import { LoadingSpinner } from '@/layouts/loading-spinner'
import { useTranslations } from 'next-intl'
import FormConfigurationSettings from '@shared/financial/boxes/create-edit/form-configuration-settings'

interface CreateEditBoxProps {
    id?: string;
    className?: string;
}

export default function CreateEditBox({ id, className }: CreateEditBoxProps) {
    const t = useTranslations('box')
    const tCommon = useTranslations('common')
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const { layout } = useLayout()

    // Queries et mutations
    // @ts-ignore
    const { data: box, isLoading: isLoadingBox } = useGetBoxQuery(id, { skip: !id })
    const [createBox] = useCreateBoxMutation()
    const [updateBox] = useUpdateBoxMutation()

    // Initialiser le formulaire
    const methods = useForm({
        mode: 'onSubmit',
        resolver: zodResolver(boxFormSchema),
        defaultValues: {
            name: '',
            description: '',
            type: BoxType.CASHIER,
            isActive: true,
            allowedCurrencies: [],
            initialBalances: [],
            refSyntax: '',
            refCounter: 0,
            logo: null
        }
    })

    // Mettre à jour le formulaire quand les données de la box sont chargées
    useEffect(() => {
        if (box) {
            console.log('Données de la box chargées:', box);
            methods.reset({
                name: box.name,
                description: box.description || '',
                type: box.type,
                isActive: box.isActive,
                allowedCurrencies: box.allowedCurrencies?.map((c: any) => c.id) || [],
                initialBalances: [],
                refSyntax: box.refSyntax || '',
                refCounter: box.refCounter || 0,
                //logo: box.logo || null
            });
        }
    }, [box, methods]);

    const onSubmit: SubmitHandler<any> = async (data) => {
        setIsLoading(true)
        try {
            console.log("Données brutes du formulaire:", data);

            // Formater les balances initiales
            const initialBalances = {};
            if (data.initialBalances && data.initialBalances.length > 0) {
                data.initialBalances.forEach((balance: any) => {
                    if (balance.currency && balance.amount > 0) {
                        initialBalances[balance.currencyCode] = balance.amount;
                    }
                });
            }

            if (id) {
                // Pour la mise à jour, on utilise PATCH avec JSON
                const patchData = {
                    name: data.name,
                    description: data.description,
                    type: data.type,
                    isActive: data.isActive,
                    refSyntax: data.refSyntax || null,
                    refCounter: data.refCounter || 0,
                    allowedCurrencies: data.allowedCurrencies || []
                };

                const cleanedPatchData = Object.fromEntries(
                    Object.entries(patchData)
                        .filter(([key, value]) =>
                            value !== undefined &&
                            !['logo', 'createdAt', 'updatedAt', 'id', 'initialBalances'].includes(key)
                        )
                );

                console.log("Données formatées pour la mise à jour:", cleanedPatchData);

                const result = await updateBox({
                    id,
                    data: cleanedPatchData
                }).unwrap();

                console.log("Résultat de la mise à jour:", result);

                toast.success(<Text as="b">{t('notifications.updated')}</Text>);
                router.push(routes.financial.boxes.view(id));
            } else {
                // Pour la création, on utilise POST avec FormData
                const formData = new FormData();

                // Ajouter les champs simples
                formData.append('name', data.name);
                formData.append('description', data.description || '');
                formData.append('type', data.type);
                formData.append('isActive', data.isActive.toString());
                formData.append('refSyntax', data.refSyntax || '');
                formData.append('refCounter', data.refCounter.toString());

                // Ajouter le logo si présent
                if (data.logo instanceof File) {
                    formData.append('logo', data.logo);
                }

                // Ajouter les devises autorisées
                if (data.allowedCurrencies && data.allowedCurrencies.length > 0) {
                    data.allowedCurrencies.forEach((currencyId: string) => {
                        formData.append('allowedCurrencies[]', currencyId);
                    });
                }

                // Ajouter les balances initiales
                if (Object.keys(initialBalances).length > 0) {
                    formData.append('initialBalances', JSON.stringify(initialBalances));
                }

                console.log("Données formatées pour la création:", Object.fromEntries(formData.entries()));

                const result = await createBox(formData).unwrap();

                console.log("Résultat de la création:", result);

                toast.success(<Text as="b">{t('notifications.created')}</Text>);
                router.push(routes.financial.boxes.list);
            }
        } catch (error) {
            console.error('Erreur détaillée:', error);
            // @ts-ignore
            const errorMessage = error.data?.detail || error.message || tCommon('errors.unknown');
            toast.error(
                <Text as="b">
                    {id ? t('errors.update') : t('errors.create')}: {errorMessage}
                </Text>
            );
        } finally {
            setIsLoading(false)
        }
    }

    if (id && isLoadingBox) {
        return <LoadingSpinner />
    }

    const MAP_STEP_TO_COMPONENT: Record<FormParts, React.FC<{ className?: string }>> = {
        [formParts.GeneralInfo]: FormGeneralInfo,
        [formParts.Balance]: FormBalanceInitial,
        [formParts.Configuration]: FormConfigurationSettings
    }

    return (
        <div className="@container">
            <FormNav
                className={cn(layout === LAYOUT_OPTIONS.BERYLLIUM && '2xl:top-[72px]')}
                id={id}
            />
            <FormProvider {...methods}>
                <form
                    className={cn('mt-6', className)}
                    onSubmit={methods.handleSubmit(onSubmit)}
                >
                    <div className="mb-10 grid gap-7 divide-y divide-dashed divide-gray-200 @2xl:gap-9 @3xl:gap-11">
                        {Object.entries(MAP_STEP_TO_COMPONENT).map(([key, Component]) => (
                            <Element
                                key={key}
                                name={formParts[key as keyof typeof formParts]}
                                className="pt-7 @2xl:pt-9 @3xl:pt-11 first:pt-0"
                            >
                                {id == null &&  <Component className="pt-7 @2xl:pt-9 @3xl:pt-11"/>}
                            </Element>
                        ))}
                    </div>
                    <FormFooter
                        isLoading={isLoading}
                        submitBtnText={id ? tCommon('buttons.update') : tCommon('buttons.create')}
                    />
                </form>
            </FormProvider>
        </div>
    )
}
