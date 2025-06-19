'use client'

import { Controller, useFormContext } from 'react-hook-form'
import { Input, Select } from 'rizzui'
import cn from '@core/utils/class-names'
import { useTranslations } from 'next-intl'
import { useGetCardTypesQuery } from '@core/services/cardTypeQuery'
import { CardStatusEnum } from '@core/types/card'
import HorizontalFormBlockWrapper from '@shared/horiozontal-block'
import QuillEditor from '@core/ui/quill-editor'

interface CardSummaryProps {
    className?: string;
}

export default function CardSummary({ className }: CardSummaryProps) {
    const t = useTranslations('card')
    const { control, register, formState: { errors } } = useFormContext()
    const { data: cardTypes = [], isLoading: isLoadingCardTypes } = useGetCardTypesQuery({})

    const statusOptions = [
        { label: t('status.active'), value: CardStatusEnum.ACTIVE },
        { label: t('status.inactive'), value: CardStatusEnum.INACTIVE },
        { label: t('status.blocked'), value: CardStatusEnum.BLOCKED },
        { label: t('status.expired'), value: CardStatusEnum.EXPIRED }
    ]

    return (
        <HorizontalFormBlockWrapper
            title={t('form.summary.title')}
            description={t('form.summary.subtitle')}
            className={cn(className)}
        >

            <Input
                label={t('form.summary.name')}
                placeholder={t('form.summary.name_placeholder')}
                {...register('name')}
                error={errors.name?.message as string}
            />

            <Controller
                name="type"
                control={control}
                render={({ field: { value, onChange } }) => (
                    <Select
                        label={t('form.summary.type')}
                        placeholder={t('form.summary.type_placeholder')}
                        options={cardTypes?.map(type => ({
                            label: type.name,
                            value: type.id
                        })) || []}
                        value={value}
                        onChange={onChange}
                        error={errors.type?.message as string}
                    />
                )}
            />

            <Controller
                name="status"
                control={control}
                render={({ field: { value, onChange } }) => (
                    <Select
                        label={t('form.summary.status')}
                        placeholder={t('form.summary.status_placeholder')}
                        options={statusOptions}
                        value={value}
                        onChange={onChange}
                        error={errors.status?.message as string}
                    />
                )}
            />

            <Controller
                name="description"
                control={control}
                render={({ field: { value, onChange } }) => (
                    <QuillEditor
                        label={t('form.summary.description')}
                        placeholder={t('form.summary.description_placeholder')}
                        error={errors.description?.message as string}
                        className={'col-span-full'}
                    />
                )}
            />
        </HorizontalFormBlockWrapper>
    )
}