import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { Input } from 'rizzui'
import { useTranslations } from 'next-intl'
import FormGroup from '@shared/form-group'
import RefSyntaxEditor from '@core/components/ref-syntax-editor'

export default function ConfigurationSettings() {
    const t = useTranslations()
    const { register, control, formState: { errors } } = useFormContext()

    return (
        <FormGroup
            title={t('department.sections.configuration')}
            description={t('department.sections.configurationDesc')}
        >

            <Input
                type="number"
                label={t('department.fields.defaultStockAlertThreshold')}
                placeholder={t('department.placeholders.defaultStockAlertThreshold')}
                {...register('defaultStockAlertThreshold', { valueAsNumber: true })}
                error={errors.defaultStockAlertThreshold?.message as string}
                className="col-span-full md:col-span-2"
                helperText={t('department.helpers.defaultStockAlertThreshold')}
            />


            <Input
                type="number"
                label={t('department.fields.refCounter')}
                placeholder={t('department.placeholders.refCounter')}
                {...register('refCounter', { valueAsNumber: true })}
                error={errors.refCounter?.message as string}
                className="col-span-full md:col-span-2"
                helperText={t('department.helpers.refCounter')}
            />

            <div className="col-span-full">
                <Controller
                    name="refSyntax"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                        <RefSyntaxEditor
                            value={value || ''}
                            onChange={onChange}
                            error={errors.refSyntax?.message as string}
                            label={t('department.fields.refSyntax')}
                            helperText={t('department.helpers.refSyntax')}
                            placeholder={t('department.placeholders.refSyntax', { counter: "12345" })}
                            className="mb-4"
                        />
                    )}
                />
            </div>
        </FormGroup>
    )
}