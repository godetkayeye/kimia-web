import { useFormContext, Controller } from 'react-hook-form'
import { DatePicker } from '@core/ui/datepicker'
import HorizontalFormBlockWrapper from '@shared/horiozontal-block'
import { ContractTypeEnum, PaymentFrequencyEnum, WorkScheduleEnum } from '@core/types/member'
import { useTranslations } from 'next-intl'
import { Currency } from '@core/types/currency'
import { useGetCurrenciesQuery } from '@core/services/currencyQuery'
import { Option } from '@core/types'
import { Input, MultiSelect, Select } from 'rizzui'
import { useState, useEffect } from 'react'
import { TimePicker } from '@core/ui/timepicker'

interface ContractualInfoFormProps {
    className?: string;
    isEditing?: boolean;
}

export default function ContractualInfoForm(
    {
        className,
        isEditing
    }: ContractualInfoFormProps) {

    const t = useTranslations('member')
    const {
        control,
        register,
        watch,
        formState: { errors }
    } = useFormContext()

    // Observer le type de contrat sélectionné
    const contractTypeValue = watch('contractType')
    const [showEndDateField, setShowEndDateField] = useState(true)
    const [showContractFields, setShowContractFields] = useState(false)

    // Observer le type d'horaire sélectionné
    const workScheduleValue = watch('workSchedule')
    const [showTimeFields, setShowTimeFields] = useState(false)
    const [showDaysFields, setShowDaysFields] = useState(false)

    // Mettre à jour l'affichage des champs en fonction du type de contrat
    useEffect(() => {
        setShowEndDateField(contractTypeValue !== ContractTypeEnum.CDI)
        setShowContractFields(!!contractTypeValue)
    }, [contractTypeValue])

    // Mettre à jour l'affichage des champs en fonction du type d'horaire
    useEffect(() => {
        setShowTimeFields(workScheduleValue === WorkScheduleEnum.PART_TIME)
        setShowDaysFields([WorkScheduleEnum.PART_TIME, WorkScheduleEnum.FLEXIBLE].includes(workScheduleValue as WorkScheduleEnum))
    }, [workScheduleValue])

    const { data: currencies, isLoading: isLoadingCurrencies } = useGetCurrenciesQuery()

    const contractTypeOptions = Object.values(ContractTypeEnum).map(type => ({
        value: type,
        label: t(`contracts.contract_type.${type}`)
    }))

    const workScheduleOptions = [
        { value: WorkScheduleEnum.FULL_TIME, label: t('contracts.work_schedule.full_time') },
        { value: WorkScheduleEnum.PART_TIME, label: t('contracts.work_schedule.part_time') },
        { value: WorkScheduleEnum.FLEXIBLE, label: t('contracts.work_schedule.flexible') },
        { value: WorkScheduleEnum.REMOTE, label: t('contracts.work_schedule.remote') }
    ]

    // Options de fréquence de paiement
    const paymentFrequencyOptions = [
        { value: PaymentFrequencyEnum.MONTHLY, label: t('contracts.payment_frequency.monthly') },
        { value: PaymentFrequencyEnum.BIWEEKLY, label: t('contracts.payment_frequency.biweekly') },
        { value: PaymentFrequencyEnum.WEEKLY, label: t('contracts.payment_frequency.weekly') },
        { value: PaymentFrequencyEnum.QUARTERLY, label: t('contracts.payment_frequency.quarterly') },
        { value: PaymentFrequencyEnum.ANNUALLY, label: t('contracts.payment_frequency.annually') }
    ]

    // Options pour le jour de paiement
    const paymentDayOptions = [
        { value: '1', label: '1' },
        { value: '5', label: '5' },
        { value: '10', label: '10' },
        { value: '15', label: '15' },
        { value: '20', label: '20' },
        { value: '25', label: '25' },
        { value: 'last', label: t('contracts.payment_frequency.last_day') }
    ]

    // Options pour le jour de la semaine (pour paiement hebdomadaire/bi-hebdomadaire)
    const weekdayOptions = [
        { value: 'monday', label: t('contracts.work_schedule.days.monday') },
        { value: 'tuesday', label: t('contracts.work_schedule.days.tuesday') },
        { value: 'wednesday', label: t('contracts.work_schedule.days.wednesday') },
        { value: 'thursday', label: t('contracts.work_schedule.days.thursday') },
        { value: 'friday', label: t('contracts.work_schedule.days.friday') }
    ]

    // Générer les options de devise à partir des données de l'API
    const currencyOptions = currencies?.map((currency: Currency) => ({
        value: currency.id,
        label: `${currency.code} (${currency.symbol})`
    })) || []

    // Options pour les jours de la semaine
    const daysOptions = [
        { value: 'monday', label: t('contracts.work_schedule.days.monday') },
        { value: 'tuesday', label: t('contracts.work_schedule.days.tuesday') },
        { value: 'wednesday', label: t('contracts.work_schedule.days.wednesday') },
        { value: 'thursday', label: t('contracts.work_schedule.days.thursday') },
        { value: 'friday', label: t('contracts.work_schedule.days.friday') },
        { value: 'saturday', label: t('contracts.work_schedule.days.saturday') },
        { value: 'sunday', label: t('contracts.work_schedule.days.sunday') }
    ]

    // Observer la fréquence de paiement pour afficher les champs appropriés
    const paymentFrequency = watch('paymentFrequency')
    const [showPaymentDay, setShowPaymentDay] = useState(false)
    const [showPaymentWeekday, setShowPaymentWeekday] = useState(false)

    useEffect(() => {
        setShowPaymentDay([PaymentFrequencyEnum.MONTHLY, PaymentFrequencyEnum.QUARTERLY, PaymentFrequencyEnum.ANNUALLY].includes(paymentFrequency as PaymentFrequencyEnum))
        setShowPaymentWeekday([PaymentFrequencyEnum.WEEKLY, PaymentFrequencyEnum.BIWEEKLY].includes(paymentFrequency as PaymentFrequencyEnum))
    }, [paymentFrequency])

    return (
        <HorizontalFormBlockWrapper
            title={t('sections.contractualInfo')}
            description={t('sections.contractualInfoDesc')}
            className={className}
        >
            <Controller
                name="contractType"
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Select
                        label={t('contracts.fields.contract_type')}
                        placeholder={t('contracts.placeholders.contract_type')}
                        className={'col-span-full'}
                        options={contractTypeOptions}
                        value={value || ''}
                        onChange={onChange}
                        clearable
                        onClear={() => onChange('')}
                        error={errors.contractType?.message as string}
                        getOptionValue={(option: Option) => option.value}
                        displayValue={(selected: string) =>
                            contractTypeOptions.find(option => option.value === selected)?.label || ''
                        }
                    />
                )}
            />

            {showContractFields && (
                <>
                    <Controller
                        name="startDate"
                        control={control}
                        render={({ field: { onChange, value } }) => (
                            <DatePicker
                                selected={value}
                                onChange={(date: Date | null) => onChange(date)}
                                dateFormat="dd/MM/yyyy"
                                error={errors.startDate?.message as string}
                                inputProps={{
                                    label: t('contracts.fields.start_date'),
                                    placeholder: t('contracts.placeholders.start_date'),
                                    clearable: true,
                                    onClear: () => onChange(null),
                                    disabled: isEditing
                                }}
                            />
                        )}
                    />

                    {showEndDateField && (
                        <Controller
                            name="endDate"
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <DatePicker
                                    selected={value}
                                    onChange={(date: Date | null) => onChange(date)}
                                    dateFormat="dd/MM/yyyy"
                                    minDate={new Date()}
                                    error={errors.endDate?.message as string}
                                    inputProps={{
                                        label: t('contracts.fields.end_date'),
                                        placeholder: t('contracts.placeholders.end_date'),
                                        clearable: true,
                                        onClear: () => onChange(null),
                                        disabled: isEditing
                                    }}
                                />
                            )}
                        />
                    )}

                    {/* Section de fréquence de paiement */}
                    <div className="col-span-full">
                        <h4 className="mt-2 text-sm font-medium">{t('contracts.fields.payment_details')}</h4>
                    </div>

                    <Controller
                        name="salary"
                        control={control}
                        render={({ field: { onChange, value } }) => (
                            <Input
                                label={t('contracts.fields.salary')}
                                placeholder={t('contracts.placeholders.salary')}
                                type="number"
                                value={value || ''}
                                onChange={(e) => onChange(e.target.value ? parseFloat(e.target.value) : '')}
                                error={errors.salary?.message as string}
                            />
                        )}
                    />
                    <Controller
                        name="currency"
                        control={control}
                        render={({ field: { onChange, value } }) => (
                            <Select
                                label={t('contracts.fields.currency')}
                                placeholder={t('contracts.placeholders.currency')}
                                options={currencyOptions}
                                value={value}
                                onChange={onChange}
                                error={errors.currency?.message as string}
                                getOptionValue={(option: Option) => option.value}
                                displayValue={(selected: string) =>
                                    currencyOptions.find(option => option.value === selected)?.label || ''
                                }
                            />
                        )}
                    />

                    <Controller
                        name="paymentFrequency"
                        control={control}
                        render={({ field: { onChange, value } }) => (
                            <Select
                                label={t('contracts.fields.payment_frequency')}
                                placeholder={t('contracts.placeholders.payment_frequency')}
                                options={paymentFrequencyOptions}
                                value={value || ''}
                                onChange={onChange}
                                error={errors.paymentFrequency?.message as string}
                                getOptionValue={(option: Option) => option.value}
                                displayValue={(selected: string) =>
                                    paymentFrequencyOptions.find(option => option.value === selected)?.label || ''
                                }
                            />
                        )}
                    />

                    {showPaymentDay && (
                        <Controller
                            name="paymentDay"
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <Select
                                    label={t('contracts.fields.payment_day')}
                                    placeholder={t('contracts.placeholders.payment_day')}
                                    options={paymentDayOptions}
                                    value={value || ''}
                                    onChange={onChange}
                                    error={errors.paymentDay?.message as string}
                                    getOptionValue={(option: Option) => option.value}
                                    displayValue={(selected: string) =>
                                        paymentDayOptions.find(option => option.value === selected)?.label || ''
                                    }
                                />
                            )}
                        />
                    )}

                    {showPaymentWeekday && (
                        <Controller
                            name="paymentWeekday"
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <Select
                                    label={t('contracts.fields.payment_weekday')}
                                    placeholder={t('contracts.placeholders.payment_weekday')}
                                    options={weekdayOptions}
                                    value={value || ''}
                                    onChange={onChange}
                                    error={errors.paymentWeekday?.message as string}
                                    getOptionValue={(option: Option) => option.value}
                                    displayValue={(selected: string) =>
                                        weekdayOptions.find(option => option.value === selected)?.label || ''
                                    }
                                />
                            )}
                        />
                    )}

                    <Controller
                        name="workSchedule"
                        control={control}
                        render={({ field: { onChange, value } }) => (
                            <Select
                                label={t('contracts.fields.work_schedule')}
                                placeholder={t('contracts.placeholders.work_schedule')}
                                className="col-span-full"
                                options={workScheduleOptions}
                                value={value || ''}
                                onChange={onChange}
                                error={errors.workSchedule?.message as string}
                                getOptionValue={(option) => option.value}
                                displayValue={(selected) =>
                                    workScheduleOptions.find(option => option.value === selected)?.label || ''
                                }
                            />
                        )}
                    />

                    {workScheduleValue === WorkScheduleEnum.FULL_TIME && (
                        <div className="col-span-full text-sm text-gray-500 italic">
                            {t('contracts.work_schedule.full_time_note')}
                        </div>
                    )}

                    {showDaysFields && (
                        <Controller
                            name="workDays"
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <MultiSelect
                                    label={t('contracts.work_schedule.fields.work_days')}
                                    placeholder={t('contracts.work_schedule.placeholders.work_days')}
                                    options={daysOptions}
                                    value={value || []}
                                    onChange={onChange}
                                    error={errors.workDays?.message as string}
                                    className="col-span-full"
                                    hideSelectedOptions={true}
                                    clearable={true}
                                    onClear={() => onChange([])}
                                />
                            )}
                        />
                    )}

                    {/* Champs d'horaire spécifiques en fonction du type d'horaire */}
                    {showTimeFields && (
                        <div className="col-span-full flex gap-4">
                            <Controller
                                name="workStartTime"
                                control={control}
                                render={({ field: { onChange, value } }) => (
                                    <TimePicker
                                        label={t('contracts.work_schedule.fields.start_time')}
                                        placeholderText={t('contracts.work_schedule.placeholders.start_time')}
                                        selected={value}
                                        onChange={onChange}
                                        error={errors.workStartTime?.message as string}
                                        className="w-full"
                                    />
                                )}
                            />
                            <Controller
                                name="workEndTime"
                                control={control}
                                render={({ field: { onChange, value } }) => (
                                    <TimePicker
                                        label={t('contracts.work_schedule.fields.end_time')}
                                        placeholderText={t('contracts.work_schedule.placeholders.end_time')}
                                        selected={value}
                                        onChange={onChange}
                                        error={errors.workEndTime?.message as string}
                                        className="w-full"
                                    />
                                )}
                            />
                        </div>
                    )}

                    {workScheduleValue === WorkScheduleEnum.REMOTE && (
                        <Input
                            label={t('contracts.work_schedule.fields.remote_location')}
                            placeholder={t('contracts.work_schedule.placeholders.remote_location')}
                            {...register('remoteLocation')}
                            error={errors.remoteLocation?.message as string}
                            className="col-span-full"
                        />
                    )}
                </>
            )}
        </HorizontalFormBlockWrapper>
    )
}