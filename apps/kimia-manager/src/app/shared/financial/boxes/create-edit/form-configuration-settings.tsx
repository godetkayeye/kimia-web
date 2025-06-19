import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { Input } from 'rizzui'
import { useTranslations } from 'next-intl'
import FormGroup from '@shared/form-group'
import RefSyntaxEditor from '@core/components/ref-syntax-editor'

export default function FormConfigurationSettings() {
    const t = useTranslations("box")
    const { register, control, formState: { errors } } = useFormContext()

    return (
        <FormGroup
            title={t('sections.configurations')}
            description={t('sections.configurationsDesc')}
        >
            <Input
                type="number"
                label={t('form.fields.refCounter')}
                placeholder={t('form.placeholders.refCounter')}
                {...register('refCounter', { valueAsNumber: true })}
                error={errors.refCounter?.message as string}
                className="col-span-full md:col-span-2"
                helperText={t('form.helpers.refCounter')}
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
                            label={t('form.fields.refSyntax')}
                            helperText={t('form.helpers.refSyntax')}
                            placeholder={t('form.placeholders.refSyntax', { counter: "12345" })}
                            className="mb-4"
                        />
                    )}
                />
            </div>
        </FormGroup>
    )
}