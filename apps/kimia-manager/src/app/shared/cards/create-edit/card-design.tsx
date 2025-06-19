'use client'

import { Controller, useFormContext } from 'react-hook-form'
import { Input, Select, Title, Text, Textarea } from 'rizzui'
import { useTranslations } from 'next-intl'
import { useGetCardDesignsQuery } from '@core/services/cardDesignQuery'
import FileUpload from '@/app/shared/file-upload'
import HorizontalFormBlockWrapper from '@shared/horiozontal-block'
import UploadZone from '@core/ui/file-upload/upload-zone'

interface CardDesignProps {
    className?: string;
}

export default function CardDesign({ className }: CardDesignProps) {
    const t = useTranslations('card')
    const { control, formState: { errors } } = useFormContext()
    const { data: cardDesigns = [], isLoading: isLoadingCardDesigns } = useGetCardDesignsQuery({})

    // @ts-ignore
    return (

        <HorizontalFormBlockWrapper
            title={t('form.design.title')}
            description={t('form.design.subtitle')}
        >
            <Controller
                name="design"
                control={control}
                render={({ field: { value, onChange } }) => (
                    <Select
                        label={t('form.design.template')}
                        placeholder={t('form.design.template_placeholder')}
                        options={cardDesigns?.map(design => ({
                            label: design.name,
                            value: design.id
                        })) || []}
                        value={value}
                        onChange={onChange}
                        error={errors.design?.message as string}
                        className={'col-span-full'}
                    />
                )}
            />

            <Controller
                name="frontFile"
                control={control}
                render={({ field: { value, onChange } }) => (
                    <UploadZone
                        name={"frontFile"}
                        label={t('form.design.front_file')}
                        getValues={() => value}
                        setValue={(_: any, file: any) => {
                            onChange(file);
                        }}
                        error={errors.backgroundImage?.message as string}
                    />
                )}
            />

            <Controller
                name="backFile"
                control={control}
                render={({ field: { value, onChange } }) => (
                    <UploadZone
                        name={"backFile"}
                        label={t('form.design.back_file')}
                        getValues={() => value}
                        setValue={(_: any, file: any) => {
                            onChange(file);
                        }}
                        error={errors.backgroundImage?.message as string}
                    />
                )}
            />

            <Controller
                name="frontBackgroundColor"
                control={control}
                render={({ field: { value, onChange } }) => (
                    <Input
                        label={t('form.design.color_front_background')}
                        placeholder={t('form.design.color_front_background_placeholder')}
                        type="color"
                        value={value}
                        onChange={onChange}
                        error={errors.backgroundColor?.message as string}
                    />
                )}
            />

            <Controller
                name="backBackgroundColor"
                control={control}
                render={({ field: { value, onChange } }) => (
                    <Input
                        label={t('from.design.color_back_background')}
                        placeholder={t('from.design.color_back_background_placeholder')}
                        type="color"
                        value={value}
                        onChange={onChange}
                        error={errors.backgroundColor?.message as string}
                        className=""
                    />
                )}
            />

        </HorizontalFormBlockWrapper>
    )
}