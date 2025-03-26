import {Controller, useFormContext} from 'react-hook-form';
import FormGroup from '@/app/shared/form-group';
import {Input, Checkbox} from 'rizzui';
import cn from '@core/utils/class-names';

interface FormWarrantyAndLocationProps {
    className?: string;
}

export default function FormWarrantyAndLocation({
                                                    className,
                                                }: FormWarrantyAndLocationProps) {
    const {
        register,
        control,
        formState: {errors},
    } = useFormContext();

    return (
        <FormGroup
            title="Garantie et localisation"
            description="Ajoutez les informations de garantie et de localisation de l'article."
            className={cn(className)}
        >
            <Input
                label="Date d'expiration de la garantie"
                placeholder="YYYY-MM-DD"
                type="date"
                labelClassName="font-medium text-gray-900"
                {...register('warrantyExpiryDate', {
                    required: 'La date d’expiration est obligatoire.',
                })}
                error={errors.warrantyExpiryDate?.message as string}
            />
            <Input
                label="Localisation"
                placeholder="Entrez l'emplacement"
                labelClassName="font-medium text-gray-900"
                {...register('location', {
                    required: 'La localisation est obligatoire.',
                })}
                error={errors.location?.message as string}
            />
            <Input
                label="Numéro de série"
                placeholder="Entrez le numéro de série"
                labelClassName="font-medium text-gray-900"
                {...register('serialNumber', {
                    required: 'Le numéro de série est obligatoire.',
                })}
                error={errors.serialNumber?.message as string}
            />
            <Controller
                name="isActive"
                control={control}
                render={({field: {value, onChange}}) => (
                    <Checkbox
                        checked={value}
                        onChange={onChange}
                        label="L'article est actif"
                        className="mt-2"
                    />
                )}
            />
        </FormGroup>
    );
}
