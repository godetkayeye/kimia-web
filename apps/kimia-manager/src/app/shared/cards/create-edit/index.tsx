'use client';

import {FormProvider, SubmitHandler, useForm} from 'react-hook-form';
import cn from '@core/utils/class-names';
import {zodResolver} from "@hookform/resolvers/zod";
import {toast} from "react-hot-toast";
import FormNav, {
    formParts,
} from '@shared/cards/create-edit/form-nav';
import {LAYOUT_OPTIONS} from "@core/config/enums";
import FormFooter from "@core/components/form-footer";
import {Text} from "rizzui";
import {useTranslations} from "next-intl";
import {useLayout} from "@/layouts/use-layout";
import {Element} from "react-scroll";
import {useCreateCardMutation, useUpdateCardMutation, useGetCardQuery} from '@core/services/cardQuery';
import {useRouter} from 'next/navigation';
import { CardStatusEnum } from "@core/types/card";
import {routes} from "@core/config/routes";
import CardSummary from './card-summary';
import CardDesign from './card-design';
import CardSettings from './card-settings';
import {useEffect} from "react";
import { cardSchema, CreateCardInput } from '@/validators/create-card.schema'

const MAP_STEP_TO_COMPONENT = {
    [formParts.summary]: CardSummary,
    [formParts.design]: CardDesign,
    [formParts.settings]: CardSettings
};

interface CreateEditCardProps {
    id?: string;
    className?: string;
}

export default function CreateEditCard(
    {
        id,
        className,
    }: CreateEditCardProps) {

    const t = useTranslations('card');
    const {layout} = useLayout();
    const router = useRouter();

    const { data: card, isLoading: isLoadingCard } = useGetCardQuery(id as string, {
        skip: !id
    });

    const [createCard, {isLoading: isCreating}] = useCreateCardMutation();
    const [updateCard, {isLoading: isUpdating}] = useUpdateCardMutation();

    const isLoading = isCreating || isUpdating || isLoadingCard;

    const methods = useForm<CreateCardInput>({
        resolver: zodResolver(cardSchema),
        defaultValues: {
            status: CardStatusEnum.ACTIVE
        }
    });

    useEffect(() => {
        if (card && id) {
            // Préparer les données pour le formulaire
            const formData = {
                ...card,
                type: card.type?.id,
                design: card.design?.id,
                // Convertir d'autres propriétés si nécessaire
            };
            
            methods.reset(formData);
        }
    }, [card, id, methods]);

    const onSubmit: SubmitHandler<CreateCardInput> = async (data) => {
        try {
            // Préparer les données pour l'API
            const formData = new FormData();

            // Transformer les références IRI
            if (data.type) {
                data.type = `/api/card_types/${data.type}`;
            }
            
            if (data.design) {
                data.design = `/api/card_designs/${data.design}`;
            }

            // Ajouter tous les champs au FormData
            Object.entries(data).forEach(([key, value]) => {
                if (value !== undefined && value !== null) {
                    if (value instanceof Date) {
                        formData.append(key, value.toISOString());
                    } else if (typeof value === 'object' && !(value instanceof File)) {
                        formData.append(key, JSON.stringify(value));
                    } else {
                        formData.append(key, value.toString());
                    }
                }
            });

            if (id) {
                await updateCard({id, data: formData}).unwrap();
                toast.success(<Text as="b">{t('cards.updated')}</Text>);
                router.push(routes.cards.view(id));
            } else {
                const result = await createCard(formData).unwrap();
                toast.success(<Text as="b">{t('cards.created')}</Text>);
                router.push(routes.cards.view(result.id));
            }
        } catch (error: any) {
            console.error('Erreur de soumission:', error);
            toast.error(
                <Text as="b">{t('common.error')}: {error.message || t('common.unknownError')}</Text>
            );
        }
    };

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
                        className
                    )}
                >
                    <div className="mb-10 grid gap-7 divide-y divide-dashed divide-gray-200 @2xl:gap-9 @3xl:gap-11">
                        {Object.entries(MAP_STEP_TO_COMPONENT).map(([key, Component]) => (
                            <Element
                                key={key}
                                name={formParts[key as keyof typeof formParts]}
                            >
                                {<Component className="pt-7 @2xl:pt-9 @3xl:pt-11"/>}
                            </Element>
                        ))}
                    </div>

                    <FormFooter
                        isLoading={isLoading}
                        submitBtnText={id ? "Mettre à jour la carte" : "Créer la carte"}
                    />
                </form>
            </FormProvider>
        </div>
    );
}