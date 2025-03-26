import {useFormContext} from 'react-hook-form';
import {Input, Select} from 'rizzui';
import cn from '@core/utils/class-names';
import FormGroup from '@/app/shared/form-group';

interface FormPriceProjectProps {
    className?: string;
}

export default function FormPriceProject({className}: FormPriceProjectProps) {
    const {
        register,
        formState: {errors},
    } = useFormContext();

    return (
        <FormGroup
            title="Prix et projet associé"
            description="Définissez le prix et le fournisseur pour ce projet."
            className={cn(className)}
        >
            <Input
                label="Prix"
                placeholder="0.00"
                className="col-span-full"
                labelClassName="font-medium text-gray-900"
                {...register('price', {required: 'Le prix est obligatoire.'})}
                error={errors.price?.message as string}
            />
            <Select
                label="Fournisseur"
                className="col-span-full"
                labelClassName="font-medium text-gray-900"
                {...register('supplier', {required: 'Le fournisseur est obligatoire.'})}
                options={[
                    {label: 'Fournisseur A', value: 'supplierA'},
                    {label: 'Fournisseur B', value: 'supplierB'},
                    {label: 'Fournisseur C', value: 'supplierC'},
                ]}
                error={errors.supplier?.message as string}
            />
        </FormGroup>
    );
}
