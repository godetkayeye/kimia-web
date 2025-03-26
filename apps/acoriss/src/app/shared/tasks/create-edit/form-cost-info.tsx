import {Controller, useFormContext} from 'react-hook-form';
import cn from '@core/utils/class-names';
import FormGroup from '@/app/shared/form-group';
import {Input, Switch, Textarea} from "rizzui";

interface FormCostInfoProps {
    className?: string;
}

export default function FormCostInfo({className}: FormCostInfoProps) {
    const {
        register,
        control,
        watch,
        formState: {errors},
    } = useFormContext();

    const isEngaged = watch('cost.isEngaged', false);

    return (
        <FormGroup
            title="Coût"
            description="Indiquez les coûts associés à cette tâche"
            className={cn(className)}
        >
            <Input
                label="Coût budgétisé"
                labelClassName="text-gray-900"
                placeholder="0.00"
                {...register('cost.budgetedCost')}
                error={errors.cost?.budgetedCost?.message as string}
                prefix={'$'}
                onChange={(e) => parseFloat(e.target.value)}
                type="number"
            />
            <Controller
                name="cost.isEngaged"
                control={control}
                render={({field: {value, onChange}}) => (
                    <Switch
                        label="Le coût est engagé"
                        labelClassName="text-gray-900"
                        className="col-span-full"
                        checked={value ?? false}
                        onChange={onChange}
                    />
                )}
            />
            <Input
                label="Coût actuel"
                labelClassName="text-gray-900"
                placeholder="0.00"
                {...register('cost.actualCost')}
                error={errors.cost?.actualCost?.message as string}
                prefix={'$'}
                onChange={(e) => parseFloat(e.target.value)}
                type="number"
                disabled={!isEngaged}
            />
            <Textarea
                label="Commentaire"
                {...register('cost.comments')}
                className="col-span-full"
                labelClassName="text-gray-900"
                error={errors.cost?.comments?.message as string}
            />
        </FormGroup>
    );
}
