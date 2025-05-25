import {Controller, useFormContext} from 'react-hook-form';
import {Input, Switch, Select} from 'rizzui';
import cn from '@core/utils/class-names';
import FormGroup from '@/app/shared/form-group';
import {ArticleUnitEnum} from '@core/types/article';
import {useGetCurrenciesQuery} from '@core/services/currencyQuery';
import {DatePicker} from "@core/ui/datepicker";

interface PricingInventoryProps {
    className?: string;
}

export default function PricingInventory({className}: PricingInventoryProps) {
    const {
        control,
        watch,
        setValue,
        formState: {errors},
    } = useFormContext();

    const {data: currencies} = useGetCurrenciesQuery();

    const isPromote = watch('isPromote');
    const type = watch('type');
    const isPhysical = type === 'PHYSICAL';

    const currencyOptions = currencies?.map(currency => ({
        label: `${currency.name} (${currency.symbol})`,
        value: currency.id,
    })) || [];

    return (
        <FormGroup
            title="Prix et inventaire"
            description="Gérez les prix et le stock de votre article"
            className={cn(className)}
        >

            <div className="flex gap-4 col-span-full">
                <Controller
                    name="price"
                    control={control}
                    render={({field}) => (
                        <Input
                            label="Prix"
                            type="number"
                            placeholder="0.00"
                            min={0}
                            className="w-full"
                            step="0.01"
                            value={field.value}
                            onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                            error={errors.price?.message as string}
                        />
                    )}
                />

                <Controller
                    name="currency"
                    control={control}
                    render={({field}) => (
                        <Select
                            label="Devise"
                            placeholder="Sélectionnez une devise"
                            options={currencyOptions}
                            value={field.value || ''}
                            onChange={field.onChange}
                            getOptionValue={(option) => option.value}
                            displayValue={(selected) =>
                                currencyOptions.find(option => option.value === selected)?.label ?? ''
                            }
                            error={errors.currency?.message as string}
                        />
                    )}
                />
            </div>

            {isPhysical && (
                <div className="flex gap-4 col-span-full">
                    <Controller
                        name="quantity"
                        control={control}
                        render={({field}) => (
                            <Input
                                label="Stock"
                                type="number"
                                placeholder="0"
                                className="w-full"
                                min={0}
                                value={field.value === null ? '' : field.value}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                error={errors.quantity?.message as string}
                            />
                        )}
                    />
                    <Controller
                        name="alertQuantity"
                        control={control}
                        render={({field}) => (
                            <Input
                                label="Seuil d'alerte"
                                type="number"
                                placeholder="0"
                                className="w-full"
                                min={0}
                                value={field.value === null ? '' : field.value}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                error={errors.alertQuantity?.message as string}
                            />
                        )}
                    />
                </div>
            )}

            <Controller
                name="isPromote"
                control={control}
                render={({field: {value, onChange}}) => (
                    <div className="col-span-full flex items-center">
                        <Switch
                            label="Activer la promotion"
                            checked={value}
                            onChange={(checked) => {
                                onChange(checked);
                                if (!checked) {
                                    setValue('promotePrice', null);
                                }
                            }}
                        />
                    </div>
                )}
            />

            {isPromote && (
                <>
                <Controller
                    name="promotePrice"
                    control={control}
                    render={({field}) => (
                        <Input
                            label="Prix promotionnel"
                            type="number"
                            placeholder="0.00"
                            min={0}
                            step="0.01"
                            value={field.value === null ? '' : field.value}
                            onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                            error={errors.promotePrice?.message as string}
                            className="col-span-full"
                        />
                    )}
                />

                    <Controller
                        name="promoteStartDate"
                        control={control}
                        render={({ field: { value, onChange, onBlur } }) => (
                            <DatePicker
                                inputProps={{ label: "Date de début de promotion" }}
                                placeholderText="Select Date"
                                dateFormat="dd/MM/yyyy"
                                onChange={onChange}
                                onBlur={onBlur}
                                selected={value}
                            />
                        )}
                    />
                    <Controller
                        name="promoteEndDate"
                        control={control}
                        render={({ field: { value, onChange, onBlur } }) => (
                            <DatePicker
                                inputProps={{ label: "Date de fin de promotion" }}
                                placeholderText="Select Date"
                                dateFormat="dd/MM/yyyy"
                                onChange={onChange}
                                onBlur={onBlur}
                                selected={value}
                            />
                        )}
                    />
                </>
            )}
        </FormGroup>
    );
}
