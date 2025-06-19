import React, { useEffect, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { Input, Select, Switch } from 'rizzui'
import { useTranslations } from 'next-intl'
import FormGroup from '@shared/form-group'
import { useGetDepartmentTypesQuery } from '@core/services/departmentTypeQuery'
import { useGetDepartmentsQuery } from '@core/services/departmentQuery'
import QuillEditor from '@core/ui/quill-editor'
import { Department, DepartmentType } from '@core/types/department'

export default function GeneralInfo() {
    const t = useTranslations()
    const { register, control, formState: { errors } } = useFormContext()

    const { data: departmentTypes = [], isLoading: isLoadingTypes } = useGetDepartmentTypesQuery()
    const { data: departments = [], isLoading: isLoadingDepartments } = useGetDepartmentsQuery({})

    const [departmentTypeOptions, setDepartmentTypeOptions] = useState([])
    const [parentDepartmentOptions, setParentDepartmentOptions] = useState([])

    useEffect(() => {
        if (departmentTypes && !isLoadingTypes) {
            setDepartmentTypeOptions(
                departmentTypes.map((type: DepartmentType) => ({
                    value: type.id,
                    label: type.name
                }))
            )
        }
    }, [departmentTypes, isLoadingTypes])

    useEffect(() => {
        if (departments && !isLoadingDepartments) {
            setParentDepartmentOptions(
                departments.map((dept: Department) => ({
                    value: dept.id,
                    label: dept.name
                }))
            )
        }
    }, [departments, isLoadingDepartments])

    return (
        <FormGroup
            title={t('department.sections.generalInfo')}
            description={t('department.sections.generalInfoDesc')}
        >
            <Input
                label={t('department.fields.name')}
                placeholder={t('department.placeholders.name')}
                {...register('name')}
                error={errors.name?.message as string}
                className="col-span-full md:col-span-2"
            />


            <div className="col-span-full flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
                <Controller
                    name="parent"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                        <Select
                            label={t('department.fields.parent')}
                            placeholder={t('department.placeholders.parent')}
                            options={parentDepartmentOptions}
                            value={parentDepartmentOptions.find((option: any) => option.value === value) || null}
                            onChange={(selectedOption: any) => onChange(selectedOption?.value)}
                            error={errors.parent?.message as string}
                            className="col-span-full md:col-span-2"
                        />
                    )}
                />

                <Controller
                    name="departmentType"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                        <Select
                            label={t('department.fields.departmentType')}
                            placeholder={t('department.placeholders.departmentType')}
                            options={departmentTypeOptions}
                            value={departmentTypeOptions.find((option: any) => option.value === value) || null}
                            onChange={(selectedOption: any) => onChange(selectedOption?.value)}
                            error={errors.departmentType?.message as string}
                            className="col-span-full md:col-span-2"
                        />
                    )}
                />
            </div>

            <Controller
                control={control}
                name="description"
                render={({ field: { onChange, value } }) => (
                    <QuillEditor
                        label={t('department.fields.description')}
                        placeholder={t('department.placeholders.description')}
                        value={value}
                        onChange={onChange}
                        className="[&>.ql-container_.ql-editor]:min-h-[100px] col-span-full"
                        labelClassName="font-medium text-gray-700 dark:text-gray-600 mb-1.5"
                        error={errors.description?.message as string}
                    />
                )}
            />

            <div className="col-span-full flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
                <Controller
                    name="isActive"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                        <Switch
                            label={t('department.fields.isActive')}
                            checked={value}
                            onChange={onChange}
                            helperText={t('department.helpers.isActive')}
                        />
                    )}
                />

                <Controller
                    name="isBookable"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                        <Switch
                            label={t('department.fields.isBookable')}
                            checked={value}
                            onChange={onChange}
                            helperText={t('department.helpers.isBookable')}
                        />
                    )}
                />
            </div>
        </FormGroup>
    )
}