import { useFormContext, useFieldArray } from 'react-hook-form';
import { Input, Text } from 'rizzui';
import cn from '@core/utils/class-names';
import FormGroup from '@shared/form-group';
import { useGetCurrenciesQuery } from '@core/services/currencyQuery';
import { useTranslations } from 'next-intl';

interface FormBalanceInitialProps {
    className?: string;
}

export default function FormBalanceInitial({ className }: FormBalanceInitialProps) {
    const t = useTranslations('box');
    const {
        control,
        register,
        watch,
        formState: { errors },
    } = useFormContext();

    const { fields } = useFieldArray({
        control,
        name: 'initialBalances',
    });

    const allowedCurrencies = watch('allowedCurrencies');

    return (
        <FormGroup
            title={t('sections.initialBalances')}
            description={t('sections.initialBalancesDesc')}
            className={cn(className)}
        >
            {fields.length === 0 && (
                <div className="col-span-full">
                    <Text className="text-gray-500">
                        {t('form.fields.noAllowedCurrencies')}
                    </Text>
                </div>
            )}

            {fields.map((field: any, index) => {
                return (
                    <div key={field.id} className="col-span-full grid grid-cols-12 gap-4 items-center">
                        <div className="col-span-8 md:col-span-9">
                            <Input
                                label={`${t('form.fields.initialBalance')} > ${field.currencyCode}`}
                                placeholder="0.00"
                                type="money"
                                step="0.01"
                                min="0"
                                className="w-full"
                                labelClassName="font-medium text-gray-900"
                                {...register(`initialBalances.${index}.amount`, {
                                    valueAsNumber: true,
                                    min: 0
                                })}
                                error={errors.initialBalances?.[index]?.amount?.message as string}
                                suffix={field.symbol}
                            />
                        </div>
                        <input
                            type="hidden"
                            {...register(`initialBalances.${index}.currency`)}
                        />
                        <input
                            type="hidden"
                            {...register(`initialBalances.${index}.currencyCode`)}
                        />
                    </div>
                )
            })}

            {fields.length === 0 && allowedCurrencies?.length === 0 && (
                <div className="col-span-full">
                    <Text className="text-amber-500">
                        {t('form.fields.noCurrenciesSelected')}
                    </Text>
                </div>
            )}
        </FormGroup>
    );
}
