import {Controller, useFormContext} from 'react-hook-form';
import {Input, Switch, Select} from 'rizzui';
import cn from '@core/utils/class-names';
import FormGroup from '@/app/shared/form-group';
import {BarcodeTypeEnum} from '@core/config/enums';

interface ArticleIdentifiersProps {
    className?: string;
}

export default function ArticleIdentifiers({className}: ArticleIdentifiersProps) {
    const {
        register,
        control,
        watch,
        setValue,
        formState: {errors},
    } = useFormContext();

    const generateBarcode = watch('generateBarcode');
    const type = watch('type');
    const isPhysical = type === 'PHYSICAL';

    const barcodeTypeOptions = Object.values(BarcodeTypeEnum).map(type => ({
        label: type,
        value: type,
    }));

    return (
        <FormGroup
            title="Identifiants et références"
            description="Gérez les références et codes-barres de votre article"
            className={cn(className)}
        >
            <div className="col-span-full sm:col-span-6 flex gap-4">
                <Input
                    label="Référence"
                    placeholder="Référence interne"
                    {...register('reference')}
                    error={errors.reference?.message as string}
                    className={"w-full"}
                />

                <Input
                    label="SKU"
                    placeholder="Stock Keeping Unit"
                    {...register('sku')}
                    error={errors.sku?.message as string}
                    className={"w-full"}
                />
            </div>

            {isPhysical && (
                <Controller
                    name="generateBarcode"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                        <div className="col-span-full flex items-center">
                            <Switch
                                label="Générer un code-barres automatiquement"
                                checked={value}
                                onChange={(checked) => {
                                    onChange(checked);
                                    if (checked) {
                                        setValue('barcode', null);
                                    }
                                }}
                                helperText="Si activé, un code-barres sera généré automatiquement."
                            />
                        </div>
                    )}
                />
            )}

            <div className="col-span-full sm:col-span-6 flex gap-4">
                {isPhysical && !generateBarcode && (
                    <Controller
                        name="barcode"
                        control={control}
                        render={({ field: { value, onChange } }) => (
                            <Input
                                label="Code-barres"
                                placeholder="Entrez le code-barres"
                                value={value}
                                onChange={onChange}
                                error={errors.barcode?.message as string}
                                className="w-full"
                                helperText="Le code-barres permet la lecture avec un lecteur optique."
                            />
                        )}
                    />
                )}

                {isPhysical && (
                    <Controller
                        name="barcodeType"
                        control={control}
                        render={({ field }) => (
                            <Select
                                label="Type de code-barres"
                                placeholder="Sélectionnez un type"
                                options={barcodeTypeOptions}
                                value={field.value}
                                onChange={field.onChange}
                                getOptionValue={(option) => option.value}
                                displayValue={(selected) =>
                                    barcodeTypeOptions.find(option => option.value === selected)?.label ?? ''
                                }
                                error={errors.barcodeType?.message as string}
                                className="w-full"
                                helperText="Le type représente le format du code-barres."
                            />
                        )}
                    />
                )}
            </div>

            {isPhysical && (
                <div className={"col-span-full sm:col-span-6 flex gap-4"}>
                    <Input
                        label="Taille (cm)"
                        placeholder="Taille en centimètres"
                        min={0}
                        step="0.01"
                        {...register('dimensions.length')}
                        error={errors.dimensions?.message as string}
                        className="w-full"
                    />
                    <Input
                        label="Largeur (cm)"
                        placeholder="Largeur en centimètres"
                        min={0}
                        step="0.01"
                        {...register('dimensions.width')}
                        error={errors.dimensions?.message as string}
                        className="w-full"
                    />
                    <Input
                        label="Hauteur (cm)"
                        placeholder="hauteur en centimètres"
                        min={0}
                        step="0.01"
                        {...register('dimensions.height')}
                        error={errors.dimensions?.message as string}
                        className="w-full"
                    />
                </div>
            )}

            {isPhysical && (
                <Controller
                    name="weight"
                    control={control}
                    render={({ field }) => (
                        <Input
                            label="Poids (kg)"
                            type="number"
                            placeholder="0.00"
                            min={0}
                            step="0.01"
                            value={field.value === null ? '' : field.value}
                            onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                            error={errors.weight?.message as string}
                            className="col-span-full sm:col-span-6"
                        />
                    )}
                />
            )}
        </FormGroup>
    );
}