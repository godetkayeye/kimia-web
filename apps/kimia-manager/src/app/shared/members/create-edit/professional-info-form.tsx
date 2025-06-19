import {Input, Select} from 'rizzui';
import {Controller, useFormContext} from 'react-hook-form';
import {Option} from "@core/types";
import {MemberStatus} from "@core/types/member";
import HorizontalFormBlockWrapper from "@shared/horiozontal-block";
import { useTranslations } from 'next-intl';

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
    
    const t = useTranslations('member');

    const statusOptions = [
        { label: t('status.active'), value: MemberStatus.ACTIVE },
        { label: t('status.inactive'), value: MemberStatus.INACTIVE },
        { label: t('status.suspended'), value: MemberStatus.SUSPENDED },
        { label: t('status.pending'), value: MemberStatus.PENDING },
        { label: t('status.terminated'), value: MemberStatus.TERMINATED },
    ];

    return (
        <HorizontalFormBlockWrapper
            title={t('sections.professionalInfo')}
            description={t('sections.professionalInfoDesc')}
        >
            <Controller
                control={control}
                name="status"
                render={({field: {onChange, value}}) => (
                    <Select
                        label={t('fields.status')}
                        options={statusOptions}
                        value={statusOptions.find(option => option.value === value)}
                        onChange={(selected: Option | null) => {
                            onChange(selected?.value);
                        }}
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
                        label={t('fields.profile')}
                        error={errors.profile?.message as string}
                        searchable={true}
                    />
                )}
            />
            <Controller
                control={control}
                name="department"
                render={({field: {onChange, value}}) => (
                    <Select
                        label={t('fields.department')}
                        options={departmentOptions}
                        value={selectedDepartment}
                        onChange={(selected: Option | null) => {
                            setSelectedDepartment(selected);
                            onChange(selected?.value);
                        }}
                        clearable={value !== null}
                        onClear={() => {
                            setSelectedDepartment(null);
                            onChange(null);
                        }}
                        searchable={true}
                        error={errors.department?.message as string}
                    />
                )}
            />
            <Input
                label={t('fields.office')}
                placeholder={t('placeholders.office')}
                {...register("office")}
                error={errors.office?.message as string}
            />
            <Input
                label={t('fields.work_phone')}
                placeholder={t('placeholders.work_phone')}
                {...register("workPhone")}
                error={errors.workPhone?.message as string}
            />
            <Input
                label={t('fields.work_email')}
                placeholder={t('placeholders.work_email')}
                {...register("workEmail")}
                error={errors.workEmail?.message as string}
            />
            <Input
                label={t('fields.employee_id')}
                placeholder={t('placeholders.employee_id')}
                {...register("employeeId")}
                error={errors.employeeId?.message as string}
            />
            
            <Input
                label={t('fields.job_title')}
                placeholder={t('placeholders.job_title')}
                error={errors.jobTitle?.message as string}
                {...register('jobTitle')}
            />
        </HorizontalFormBlockWrapper>
    )
}