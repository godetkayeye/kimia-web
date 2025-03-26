import {useFormContext} from 'react-hook-form';
import {Input, Select} from 'rizzui';
import cn from '@core/utils/class-names.ts';
import FormGroup from '@shared//form-group.tsx';

interface FormQuantityUnitProps {
    className?: string;
}

export default function FormBalanceInitial({className}: FormQuantityUnitProps) {
    const {
        register,
        formState: {errors},
    } = useFormContext();

    return (
        <FormGroup
            title="Balance"
            description="Définissez la balance initiale."
            className={cn(className)}
        >
            <Input
                label="Balance initiale"
                placeholder="0"
                className="col-span-full"
                labelClassName="font-medium text-gray-900"
                {...register('balance', {required: 'La balance initiale est obligatoire.'})}
                error={errors.balance?.message as string}
            />
        </FormGroup>
    );
}
