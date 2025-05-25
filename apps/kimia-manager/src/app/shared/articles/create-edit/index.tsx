'use client';

import {FormProvider, SubmitHandler, useForm, useFormContext} from 'react-hook-form';
import cn from '@core/utils/class-names';
import ArticleSummary from './article-summary';
import PricingInventory from './pricing-inventory';
import ArticleMedia from './article-media';
import ArticleIdentifiers from './article-identifiers';
import ArticleVisibility from './article-visibility';
import {articleSchema, CreateArticleInput} from "@core/validators/create-article.schema";
import {zodResolver} from "@hookform/resolvers/zod";
import {toast} from "react-hot-toast";
import FormNav, {
    formParts,
} from '@shared/articles/create-edit/form-nav';
import {LAYOUT_OPTIONS} from "@core/config/enums";
import FormFooter from "@core/components/form-footer";
import {Text} from "rizzui";
import {useTranslations} from "next-intl";
import ArticleSeo from "@shared/articles/create-edit/article-seo";
import ShippingInfo from "@shared/articles/create-edit/shipping-info";
import DeliveryEvent from "@shared/articles/create-edit/delivery-event";
import ArticleVariants from "@shared/articles/create-edit/article-variants";
import {useLayout} from "@/layouts/use-layout";
import {Element} from "react-scroll";
import {useCreateArticleMutation, useUpdateArticleMutation} from '@core/services/articleQuery';
import {useRouter} from 'next/navigation';
import {Article, ArticleStatusEnum, ArticleTypeEnum, ArticleUnitEnum} from "@core/types/article";
import {BarcodeTypeEnum} from "@core/config/enums";
import {routes} from "@core/config/routes";
import {remove} from "lodash";
import useOrganization from "@core/hooks/use-organization";

const MAP_STEP_TO_COMPONENT = {
    [formParts.summary]: ArticleSummary,
    [formParts.pricingInventory]: PricingInventory,
    [formParts.articleVisibility]: ArticleVisibility,
    [formParts.articleIdentifiers]: ArticleIdentifiers,
    [formParts.media]: ArticleMedia,
    //[formParts.shipping]: ShippingInfo,
    //[formParts.deliveryEvent]: DeliveryEvent,
    //[formParts.seo]: ArticleSeo,
    //[formParts.variantOptions]: ArticleVariants,
    //[formParts.tagsAndCategory]: ArticleTaxonomies,
};

interface CreateEditArticleProps {
    id?: string;
    className?: string;
}

export default function CreateEditArticle(
    {
        id,
        className,
    }: CreateEditArticleProps) {

    const t = useTranslations('article');
    const {layout} = useLayout();
    const router = useRouter();
    const {organization} = useOrganization();

    const [createArticle, {isLoading: isCreating}] = useCreateArticleMutation();
    const [updateArticle, {isLoading: isUpdating}] = useUpdateArticleMutation();

    const isLoading = isCreating || isUpdating;

    const methods = useForm<CreateArticleInput>({
        resolver: zodResolver(articleSchema),
        defaultValues: {
            currency: organization?.currency?.id || '',
            unit: ArticleUnitEnum.ARTICLE,
            type: ArticleTypeEnum.PHYSICAL,
            isComposite: false,
            status: ArticleStatusEnum.ACTIVE,
            isVisible: true,
            isFeatured: false,
            barcodeType: BarcodeTypeEnum.EAN8,
            isBarcodeGenerated: false,
            isPromote: false,
            promotePrice: 0,
        }
    });

    const onSubmit: SubmitHandler<CreateArticleInput> = async (data) => {
        try {
            // Ajouter la devise seulement si elle existe
            if (data.currency) {
                data.currency = `/api/currencies/${data.currency}`;
            }

            const formData = new FormData();

            Object.entries(data).forEach(([key, value]) => {
                if (value !== undefined && value !== null) {
                    if (value instanceof Date) {
                        formData.append(key, value.toISOString());
                    } else if (typeof value === 'object') {
                        formData.append(key, JSON.stringify(value));
                    } else {
                        formData.append(key, value.toString());
                    }
                }
            });

            // Si vous avez des fichiers à ajouter séparément
            if (data.images && Array.isArray(data.images)) {
                data.images.forEach((image, index) => {
                    if (image instanceof File) {
                        formData.append(`images[${index}]`, image);
                    }
                });
            }

            const categoriesData: string[] = [];
            if (data.categories && Array.isArray(data.categories)) {
                data.categories.forEach((categorie) => {
                    categoriesData.push(`/api/article_categories/${categorie}`);
                });
            }

            formData.delete('categories');
            categoriesData.forEach((cat, index) => {
                formData.append(`categories[${index}]`, cat);
            });

            console.log('formData', formData);

            if (id) {
                await updateArticle({id, data: formData}).unwrap();
                toast.success(<Text as="b">{t('articles.updated')}</Text>);
            } else {
                const result = await createArticle(formData).unwrap();
                toast.success(<Text as="b">{t('articles.created')}</Text>);
                router.push(routes.articles.view(result.id));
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
                        submitBtnText={id ? "Mettre à jour l'article" : "Créer l'article"}
                    />
                </form>
            </FormProvider>
        </div>
    );
}