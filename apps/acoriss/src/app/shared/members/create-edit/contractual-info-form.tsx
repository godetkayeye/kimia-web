import {useFormContext, Controller} from 'react-hook-form';
import {DatePicker} from "@core/ui/datepicker.tsx";
import HorizontalFormBlockWrapper from "@shared//horiozontal-block.tsx";

interface AdditionalInfoFormProps {
    className?: string;
    isEditing?: boolean;
}

export default function ContractualInfoForm(
    {
        className,
        isEditing
    }: AdditionalInfoFormProps) {

    const {
        control,
        formState: {errors},
    } = useFormContext();

    return (
        <HorizontalFormBlockWrapper
            title="Contrat"
            description="Informations contractuelles"
            className={className}
        >
            <Controller
                name="startDate"
                control={control}
                render={({field: {onChange, value}}) => (
                    <DatePicker
                        label="Date de début"
                        placeholder="Sélectionner une date"
                        selected={value}
                        onChange={(date: Date | null) => onChange(date)}
                        dateFormat="dd/MM/yyyy"
                        error={errors.startDate?.message as string}
                        inputProps={{
                            inputClassName: 'h-11'
                        }}
                    />
                )}
            />
            <Controller
                name="endDate"
                control={control}
                render={({field: {onChange, value}}) => (
                    <DatePicker
                        label="Date de fin"
                        placeholder="Sélectionner une date"
                        selected={value}
                        onChange={(date: Date | null) => onChange(date)}
                        dateFormat="dd/MM/yyyy"
                        minDate={new Date()}
                        error={errors.endDate?.message as string}
                        inputProps={{
                            inputClassName: 'h-11'
                        }}
                    />
                )}
            />
        </HorizontalFormBlockWrapper>
    );
}