import {Input, Select} from 'rizzui';
import {Controller, useFormContext} from 'react-hook-form';
import {Option} from "@/types";
import {MemberStatus} from "@core/types/member";
import HorizontalFormBlockWrapper from "@shared/horiozontal-block.tsx";

interface ProfessionalInfoFormProps {
    profileOptions: Option[];
    departmentOptions: Option[];
    selectedProfile: Option | null;
    selectedDepartment: Option | null;
    setSelectedProfile: (option: Option | null) => void;
    setSelectedDepartment: (option: Option | null) => void;
    isEditing?: boolean;
}

export default function ProfessionalInfoForm(
    {
        profileOptions,
        departmentOptions,
        selectedProfile,
        selectedDepartment,
        setSelectedProfile,
        setSelectedDepartment,
        isEditing
    }: ProfessionalInfoFormProps) {

    const {
        register,
        control,
        formState: {errors},
    } = useFormContext();

    const statusOptions = [
        { label: 'Actif', value: MemberStatus.ACTIVE },
        { label: 'Inactif', value: MemberStatus.INACTIVE },
        { label: 'Suspendu', value: MemberStatus.SUSPENDED },
    ];

    return (
        <HorizontalFormBlockWrapper
            title="Informations proffessionnelles"
            description="Détails du poste et affectation"
        >
            <Controller
                control={control}
                name="status"
                render={({field: {onChange, value}}) => (
                    <Select
                        options={statusOptions}
                        value={statusOptions.find(option => option.value === value)}
                        onChange={(selected: Option | null) => {
                            onChange(selected?.value);
                        }}
                        label="Statut"
                        error={errors.status?.message as string}
                    />
                )}
            />
            <Controller
                control={control}
                name="profile"
                render={({field: {onChange}}) => (
                    <Select
                        options={profileOptions}
                        value={selectedProfile}
                        onChange={(selected: Option | null) => {
                            setSelectedProfile(selected);
                            onChange(selected?.value);
                        }}
                        label="Profile"
                        error={errors.profile?.message as string}
                    />
                )}
            />
            <Controller
                control={control}
                name="department"
                render={({field: {onChange}}) => (
                    <Select
                        options={departmentOptions}
                        value={selectedDepartment}
                        onChange={(selected: Option | null) => {
                            setSelectedDepartment(selected);
                            onChange(selected?.value);
                        }}
                        label="Département"
                        error={errors.department?.message as string}
                    />
                )}
            />
            <Input
                label="Téléphone professionnel"
                placeholder="+33 1 23 45 67 89"
                {...register("workPhone")}
                error={errors.workPhone?.message as string}
            />
            <Input
                label="Email professionnel"
                placeholder="j.doe@company.com"
                {...register("workEmail")}
                error={errors.workEmail?.message as string}
            />
            <Input
                label="Titre du poste"
                placeholder="Développeur Full Stack"
                {...register("jobTitle")}
                error={errors.jobTitle?.message as string}
            />
            <Input
                label="ID employé"
                placeholder="EMP123"
                {...register("employeeId")}
                error={errors.employeeId?.message as string}
            />
            <Input
                label="Bureau"
                placeholder="B-123"
                {...register("office")}
                error={errors.office?.message as string}
            />
        </HorizontalFormBlockWrapper>

    )
}