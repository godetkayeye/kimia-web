import {Controller, useFormContext} from 'react-hook-form';
import {Input} from 'rizzui';
import cn from '@core/utils/class-names';
import FormGroup from '@/app/shared/form-group';
import {DatePicker} from "@core/ui/datepicker.tsx";

interface FormSenderInfoProps {
    className?: string;
}

export default function FormTimeManagementInfo({className}: FormSenderInfoProps) {
    const {
        register,
        control,
        formState: {errors},
    } = useFormContext();
    return (
        <FormGroup
            title="Gestion du temps"
            description="Définissez la durée réelle et la durée prévue de la tâche"
            className={cn(className)}
        >
            <Controller
                name="startDate"
                control={control}
                render={({field: {value, onChange, onBlur}}) => (
                    <DatePicker
                        inputProps={{label: 'Date de début'}}
                        placeholderText="Choisir une date"
                        dateFormat="dd/MM/yyyy"
                        onChange={onChange}
                        onBlur={onBlur}
                        selected={value}
                        error={errors.startDate?.message as string}
                    />
                )}
            />
            <Controller
                name="dueDate"
                control={control}
                render={({field: {value, onChange, onBlur}}) => (
                    <DatePicker
                        inputProps={{label: "Date d'échéance"}}
                        placeholderText="Choisir une date"
                        dateFormat="dd/MM/yyyy"
                        onChange={onChange}
                        onBlur={onBlur}
                        selected={value}
                        error={errors.dueDate?.message as string}
                    />
                )}
            />
        </FormGroup>
    );
}
