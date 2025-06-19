import React, { useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { Input, Select, Switch } from 'rizzui'
import { useTranslations } from 'next-intl'
import { useGetZonesQuery } from '@core/services/zoneQuery'
import { ZoneTypeEnum } from '@core/types/zone'
import FormGroup from '@shared/form-group'
import QuillEditor from '@core/ui/quill-editor'
import hideRechartsConsoleError from '@core/utils/recharts-console-error'

// Appliquer la correction pour les erreurs de console Recharts
hideRechartsConsoleError()

export default function GeneralInfo({ className }: { className?: string }) {
    const t = useTranslations()
    const { data: zones = [], isLoading: isLoadingZones } = useGetZonesQuery({ filters: { 'isActive': true } })

    const {
        register,
        control,
        watch,
        formState: { errors }
    } = useFormContext()

    const initialData = watch()
    const currentId = initialData?.id

    // Utiliser useMemo pour éviter de recréer les options à chaque rendu
    const parentZoneOptions = useMemo(() => {
        if (!zones || isLoadingZones) return []

        return zones
            .filter(zone => zone.id !== currentId) // Exclure la zone actuelle
            .map((zone) => ({
                value: zone.id,
                label: zone.name
            }))
    }, [zones, isLoadingZones, currentId])

    // Options pour les types de zones - également avec useMemo
    const zoneTypeOptions = useMemo(() => {
        return Object.values(ZoneTypeEnum).map(type => ({
            value: type,
            label: t(`zone.types.${type}`)
        }))
    }, [t])

    return (
        <FormGroup
            title={t('zone.sections.generalInfo')}
            description={t('zone.sections.generalInfoDesc')}
            className={className}
        >
            <Input
                label={t('zone.fields.name')}
                placeholder={t('zone.placeholders.name')}
                {...register('name')}
                error={errors.name?.message as string}
            />

            <Controller
                name="type"
                control={control}
                render={({ field: { value, onChange } }) => (
                    <Select
                        label={t('zone.fields.type')}
                        placeholder={t('zone.placeholders.type')}
                        options={zoneTypeOptions}
                        value={zoneTypeOptions.find(option => option.value === value) || null}
                        onChange={(selectedOption: any) => onChange(selectedOption?.value)}
                        error={errors.type?.message as string}
                    />
                )}
            />

            <Controller
                control={control}
                name="description"
                render={({ field: { onChange, value } }) => (
                    <QuillEditor
                        label={t('zone.fields.description')}
                        placeholder={t('zone.placeholders.description')}
                        value={value}
                        onChange={onChange}
                        className="[&>.ql-container_.ql-editor]:min-h-[100px] col-span-full"
                        labelClassName="font-medium text-gray-700 dark:text-gray-600 mb-1.5"
                        error={errors.description?.message as string}
                    />
                )}
            />

            <Controller
                name="parentZone"
                control={control}
                render={({ field: { value, onChange } }) => (
                    <Select
                        label={t('zone.fields.parentZone')}
                        placeholder={t('zone.placeholders.parentZone')}
                        options={parentZoneOptions}
                        value={parentZoneOptions.find(option => option.value === value) || null}
                        onChange={(selectedOption: any) => onChange(selectedOption?.value)}
                        error={errors.parentZone?.message as string}
                        helperText={t('zone.helpers.parentZone')}
                    />
                )}
            />

            <Input
                label={t('zone.fields.keywords')}
                placeholder={t('zone.placeholders.keywords')}
                {...register('keywords')}
                error={errors.keywords?.message as string}
                helperText={t('zone.helpers.keywords')}
            />

            <div className="col-span-full flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
                <Controller
                    name="isActive"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                        <Switch
                            label={t('zone.fields.isActive')}
                            checked={value}
                            onChange={onChange}
                            helperText={t('zone.helpers.isActive')}
                        />
                    )}
                />

                <Controller
                    name="requiresAttendanceTracking"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                        <Switch
                            label={t('zone.fields.requiresAttendanceTracking')}
                            checked={value}
                            onChange={onChange}
                            helperText={t('zone.helpers.requiresAttendanceTracking')}
                        />
                    )}
                />
            </div>
        </FormGroup>
    )
}