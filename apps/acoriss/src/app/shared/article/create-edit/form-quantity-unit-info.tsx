import {useFormContext} from 'react-hook-form';
import {Input, Select} from 'rizzui';
import cn from '@core/utils/class-names';
import FormGroup from '@/app/shared/form-group';

interface FormQuantityUnitProps {
    className?: string;
}

export default function FormQuantityUnit({className}: FormQuantityUnitProps) {
    const {
        register,
        formState: {errors},
    } = useFormContext();

    return (
        <FormGroup
            title="Quantité et unité"
            description="Définissez la quantité et l'unité associée."
            className={cn(className)}
        >
            <Input
                label="Quantité"
                placeholder="0"
                className="col-span-full"
                labelClassName="font-medium text-gray-900"
                {...register('quantity', {required: 'La quantité est obligatoire.'})}
                error={errors.quantity?.message as string}
            />
            <Select
                label="Unité"
                className="col-span-full"
                labelClassName="font-medium text-gray-900"
                {...register('unit', {required: 'L’unité est obligatoire.'})}
                options={[
                    {label: 'Kg', value: 'kg'},
                    {label: 'Litre', value: 'litre'},
                    {label: 'Pièce', value: 'piece'},
                    {label: 'Mètre', value: 'meter'},
                ]}
                error={errors.unit?.message as string}
            />
        </FormGroup>
    );
}
