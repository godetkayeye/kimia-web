import {Controller, useFormContext} from 'react-hook-form';
import FormGroup from '@/app/shared/form-group';
import {Input, Select, Textarea} from 'rizzui';
import NoSSR from '@core/components/no-ssr';
import {
    priorities,
    complexities
} from '@/app/shared/tasks/create-edit/select-options';

export default function FormTaskInfo() {
    const {
        control,
        register,
        formState: {errors},
    } = useFormContext();
    return (
        <FormGroup
            title="Détails de la tâche"
            description="Saisissez les informations de base sur la tâche"
        >
            <NoSSR>
                <Input
                    label="Nom"
                    {...register('name')}
                    className="col-span-full"
                    labelClassName="text-gray-900"
                    error={errors.name?.message as string}
                />
                <Textarea
                    label="Description"
                    {...register('description')}
                    className="col-span-full"
                    labelClassName="text-gray-900"
                    error={errors?.description?.message as string}
                />
                <Controller
                    control={control}
                    name="priority"
                    render={({field: {value, onChange}}) => (
                        <Select
                            label="Priorité"
                            labelClassName="text-gray-900"
                            dropdownClassName="p-2 gap-1 grid !z-10"
                            inPortal={false}
                            value={value}
                            onChange={onChange}
                            options={priorities}
                            getOptionValue={(option) => option.value}
                            displayValue={(selected: string) =>
                                priorities?.find((c) => c.value === selected)?.label ?? ''
                            }
                            error={errors?.priority?.message as string}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="complexity"
                    render={({field: {value, onChange}}) => (
                        <Select
                            label="Complexité"
                            labelClassName="text-gray-900"
                            dropdownClassName="p-2 gap-1 grid !z-10"
                            inPortal={false}
                            value={value}
                            onChange={onChange}
                            options={complexities}
                            getOptionValue={(option) => option.value}
                            displayValue={(selected: string) =>
                                complexities?.find((c) => c.value === selected)?.label
                            }
                            error={errors?.complexity?.message as string}
                        />
                    )}
                />
            </NoSSR>
        </FormGroup>
    );
}
