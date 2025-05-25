import {Controller, useFormContext} from 'react-hook-form';
import {Input, Textarea, Select, MultiSelect} from 'rizzui';
import cn from '@core/utils/class-names';
import FormGroup from '@/app/shared/form-group';
import {ArticleTypeEnum, ArticleUnitEnum} from '@core/types/article';
import {useGetArticleCategoriesQuery} from '@core/services/articleCategoryQuery';
import QuillEditor from "@core/ui/quill-editor";
import {useTranslations} from "next-intl";

interface ArticleSummaryProps {
    className?: string;
}

export default function ArticleSummary({className}: ArticleSummaryProps) {
    const {
        register,
        control,
        formState: {errors},
    } = useFormContext();
    const t = useTranslations();

    const {data: categories} = useGetArticleCategoriesQuery({filters: {}});

    const articleTypeOptions = Object.values(ArticleTypeEnum).map(type => ({
        label: t(`article.type.${type}`),
        value: type,
    }));

    const categoryOptions = categories?.map(category => ({
        label: category.name,
        value: category.id,
    })) || [];

    const unitOptions = Object.values(ArticleUnitEnum).map(unit => ({
        label: t(`article.unit.${unit}`),
        value: unit,
    }));

    return (
        <FormGroup
            title="Informations générales"
            description="Informations de base de l'article"
            className={cn(className)}
        >
            <Input
                label="Nom de l'article"
                placeholder="Entrez le nom de l'article"
                className="col-span-full"
                {...register('name')}
                error={errors.name?.message as string}
            />

            <div className="col-span-full">
                <Controller
                    control={control}
                    name="description"
                    render={({field: {onChange, value}}) => (
                        <QuillEditor
                            label="Description"
                            placeholder="Entrez la description de l'article"
                            value={value}
                            onChange={onChange}
                            className="[&>.ql-container_.ql-editor]:min-h-[100px]"
                            labelClassName="font-medium text-gray-700 dark:text-gray-600 mb-1.5"
                            error={errors.description?.message as string}
                        />
                    )}
                />
            </div>

            <div className="flex gap-4 col-span-full">
                <Controller
                    name="type"
                    control={control}
                    render={({field}) => (
                        <Select
                            label="Type d'article"
                            placeholder="Sélectionnez le type d'article"
                            options={articleTypeOptions}
                            value={field.value}
                            onChange={field.onChange}
                            getOptionValue={(option) => option.value}
                            displayValue={(selected) =>
                                articleTypeOptions.find(option => option.value === selected)?.label ?? ''
                            }
                            error={errors.type?.message as string}
                        />
                    )}
                />


                <Controller
                    name="unit"
                    control={control}
                    render={({field}) => (
                        <Select
                            label="Unité"
                            placeholder="Sélectionnez une unité"
                            options={unitOptions}
                            value={field.value}
                            onChange={field.onChange}
                            getOptionValue={(option) => option.value}
                            displayValue={(selected) =>
                                unitOptions.find(option => option.value === selected)?.label ?? ''
                            }
                            error={errors.unit?.message as string}
                        />
                    )}
                />
            </div>

            <Controller
                name="categories"
                control={control}
                render={({field}) => (
                    <MultiSelect
                        label="Catégories"
                        placeholder="Sélectionnez les catégories"
                        className="col-span-full"
                        options={categoryOptions}
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.categories?.message as string}
                        searchable
                        clearable
                    />
                )}
            />
        </FormGroup>
    );
}