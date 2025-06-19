'use client'

import { Input, Switch, Password } from 'rizzui'
import { Controller, useFormContext, useWatch } from 'react-hook-form'
import UploadZone from '@core/ui/file-upload/upload-zone'
import { PhoneNumber } from "@core/ui/phone-input"
import HorizontalFormBlockWrapper from '@shared/horiozontal-block'
import CountrySelect from '@core/ui/country-select'
import useOrganization from '@/hooks/use-organization'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect } from 'react'


interface PersonalInfoFormProps {
    className?: string;
    isEditing?: boolean;
}

export default function PersonalInfoForm(
    {
        className,
        isEditing
    }: PersonalInfoFormProps) {
    const t = useTranslations('member')
    const {
        register,
        control,
        clearErrors,
        setValue,
        formState: { errors }
    } = useFormContext()
    const { organization } = useOrganization();
    const locale = useLocale();

    // Observer la valeur de createAccount pour afficher/masquer le champ de mot de passe
    const createAccount = useWatch({
        control,
        name: 'createAccount',
        defaultValue: false
    })

    // Réinitialiser le mot de passe si createAccount est désactivé
    useEffect(() => {
        if (!createAccount) {
            setValue('plainPassword', '')
        }
    }, [createAccount, setValue])

    return (
        <HorizontalFormBlockWrapper
            title={t('sections.generalInfo')}
            description={t('sections.generalInfoDesc')}
            className={className}
        >
            <Input
                label={t('fields.firstname')}
                placeholder="John"
                {...register('firstname')}
                error={errors?.firstname?.message as string}
            />
            <Input
                label={t('fields.lastname')}
                placeholder={t('placeholders.lastname')}
                {...register('lastname')}
                error={errors?.lastname?.message as string}
            />
            <Input
                label={t('fields.postname')}
                placeholder={t('placeholders.postname')}
                {...register('postname')}
                error={errors?.postname?.message as string}
            />
            <Controller
                name={'country'}
                control={control}
                render={({ field: { value, onChange } }) => (
                    <CountrySelect
                        label={t('fields.country')}
                        placeholder={t('placeholders.country')}
                        value={value || ''}
                        onChange={onChange}
                        locale={locale || organization?.locale}
                        error={errors?.country?.message as string}
                    />
                )}
            />

            <Controller
                name={'phone'}
                control={control}
                render={({ field: { value, onChange } }) => (
                    <PhoneNumber
                        label={t('fields.phone')}
                        country={organization?.country || 'cd'}
                        value={value}
                        onChange={onChange}
                        error={errors?.phone?.message as string}
                    />
                )}
            />

            <Input
                label={t('fields.email')}
                placeholder={t('placeholders.email')}
                type="email"
                {...register('email')}
                error={errors?.email?.message as string}
            />

            {!isEditing && (
                <>
                    {/*<Controller
                        name="photo"
                        control={control}
                        render={({ field }) => (
                            <UploadZone
                                name="photo"
                                label={t('fields.photo')}
                                className="col-span-full"
                                getValues={() => field.value}
                                setValue={(_: any, value: any) => {
                                    // Si value est un tableau, prendre le premier élément
                                    const fileToSet = Array.isArray(value) ? value[0] : value
                                    field.onChange(fileToSet)
                                    setValue('photo', fileToSet, {
                                        shouldValidate: true,
                                        shouldDirty: true
                                    })
                                    clearErrors('photo')
                                }}
                                error={errors?.photo?.message as string}
                                accept={['image/jpeg', 'image/png']}
                            />
                        )}
                    />*/}

                    <Controller
                        name="createAccount"
                        control={control}
                        render={({ field: { value, onChange } }) => (
                            <div className="col-span-full">
                                <Switch
                                    label={t('fields.create_account')}
                                    placeholder={t('placeholders.create_account')}
                                    checked={value}
                                    onChange={onChange}
                                    helperText={t('helpers.create_account')}
                                />
                            </div>
                        )}
                    />

                    {createAccount && (
                        <Controller
                            name="plainPassword"
                            control={control}
                            render={({ field }) => (
                                <Password
                                    label={t('fields.password')}
                                    placeholder={t('placeholders.password')}
                                    {...field}
                                    error={errors?.plainPassword?.message as string}
                                    className="col-span-full"
                                />
                            )}
                        />
                    )}
                </>
            )}
        </HorizontalFormBlockWrapper>
    )
}