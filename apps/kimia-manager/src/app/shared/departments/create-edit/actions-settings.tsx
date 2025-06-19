import React, { useEffect, useState } from 'react';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import { Button, Input, Select, Textarea } from 'rizzui';
import { PiPlusBold, PiTrashBold } from 'react-icons/pi';
import { useTranslations } from 'next-intl';
import { useGetDepartmentsQuery } from '@core/services/departmentQuery';
import FormGroup from '@shared/form-group';

type Option = {
  value: string;
  label: string;
};

export function ActionsSettings() {
  const t = useTranslations();
  const { control, register, formState: { errors } } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'specificActions',
  });

  const { data: departments, isLoading: departmentsIsLoading } = useGetDepartmentsQuery({});
  const [departmentOptions, setDepartmentOptions] = useState<Option[]>([]);

  // Types d'actions possibles
  const actionTypes = [
    { value: 'FORWARD', label: t('department.actionTypes.forward') },
    { value: 'UPDATE_STATUS', label: t('department.actionTypes.updateStatus') },
    { value: 'NOTIFY', label: t('department.actionTypes.notify') },
    { value: 'VALIDATE', label: t('department.actionTypes.validate') },
    { value: 'REJECT', label: t('department.actionTypes.reject') },
  ];

  // Statuts possibles
  const statusOptions = [
    { value: 'PENDING', label: t('department.statuses.pending') },
    { value: 'PROCESSING', label: t('department.statuses.processing') },
    { value: 'COMPLETED', label: t('department.statuses.completed') },
    { value: 'REJECTED', label: t('department.statuses.rejected') },
    { value: 'CANCELLED', label: t('department.statuses.cancelled') },
  ];

  useEffect(() => {
    if (departments && departments.length > 0) {
      const options = departments.map((department: any) => ({
        value: department.id,
        label: department.name,
      }));
      setDepartmentOptions(options);
    }
  }, [departments, departmentsIsLoading]);

  return (
    <FormGroup
      title={t('department.sections.actions')}
      description={t('department.sections.actionsDesc')}
    >
      <div className="col-span-full @container">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="mb-8 grid grid-cols-1 items-start rounded-lg border border-muted p-4 shadow @md:p-5 @xl:p-6"
          >
            <div className="grid w-full items-start gap-3 @md:grid-cols-2 @lg:gap-4 @xl:grid-cols-2 @2xl:gap-5 @4xl:grid-cols-2">
              <Input
                label={t('department.fields.actionName')}
                placeholder={t('department.placeholders.actionName')}
                {...register(`specificActions.${index}.label`)}
                error={errors?.specificActions?.[index]?.label?.message as string}
              />
              
              <Controller
                control={control}
                name={`specificActions.${index}.type`}
                render={({ field: { value, onChange } }) => (
                  <Select
                    label={t('department.fields.actionType')}
                    placeholder={t('department.placeholders.actionType')}
                    options={actionTypes}
                    value={actionTypes.find(option => option.value === value) || null}
                    onChange={(selectedOption) => onChange(selectedOption?.value)}
                    error={errors?.specificActions?.[index]?.type?.message as string}
                  />
                )}
              />

              <Textarea
                label={t('department.fields.requirement')}
                placeholder={t('department.placeholders.requirement')}
                {...register(`specificActions.${index}.requirement`)}
                className="col-span-full"
                textareaClassName="h-20"
                error={errors?.specificActions?.[index]?.requirement?.message as string}
              />

              {/* Champs conditionnels en fonction du type d'action */}
              <Controller
                control={control}
                name={`specificActions.${index}.type`}
                render={({ field: { value } }) => {
                  if (value === 'FORWARD') {
                    return (
                      <Controller
                        control={control}
                        name={`specificActions.${index}.departmentToSendId`}
                        render={({ field: { value, onChange } }) => (
                          <Select
                            label={t('department.fields.departmentToSend')}
                            placeholder={t('department.placeholders.departmentToSend')}
                            options={departmentOptions}
                            value={departmentOptions.find(option => option.value === value) || null}
                            onChange={(selectedOption) => onChange(selectedOption?.value)}
                            error={errors?.specificActions?.[index]?.departmentToSendId?.message as string}
                          />
                        )}
                      />
                    );
                  } else if (value === 'UPDATE_STATUS') {
                    return (
                      <Controller
                        control={control}
                        name={`specificActions.${index}.statusToUpdate`}
                        render={({ field: { value, onChange } }) => (
                          <Select
                            label={t('department.fields.statusToUpdate')}
                            placeholder={t('department.placeholders.statusToUpdate')}
                            options={statusOptions}
                            value={statusOptions.find(option => option.value === value) || null}
                            onChange={(selectedOption) => onChange(selectedOption?.value)}
                            error={errors?.specificActions?.[index]?.statusToUpdate?.message as string}
                          />
                        )}
                      />
                    );
                  } else if (value === 'NOTIFY') {
                    return (
                      <Input
                        label={t('department.fields.notificationMessage')}
                        placeholder={t('department.placeholders.notificationMessage')}
                        {...register(`specificActions.${index}.notificationMessage`)}
                        error={errors?.specificActions?.[index]?.notificationMessage?.message as string}
                      />
                    );
                  }
                  return null;
                }}
              />
            </div>
            <Button
              variant="text"
              color="danger"
              onClick={() => remove(index)}
              className="-mx-2 -mb-1 ms-auto mt-5 h-auto px-2 py-1 font-semibold"
            >
              <PiTrashBold className="me-1 h-[18px] w-[18px]"/> {t('common.text-delete')}
            </Button>
          </div>
        ))}
        <div className="flex w-full justify-between @4xl:flex-row @4xl:pt-6">
          <Button
            onClick={() => append({ 
              label: '', 
              type: '', 
              requirement: '', 
              departmentToSendId: null, 
              officeToSendId: null,
              statusToUpdate: null, 
              notificationMessage: '' 
            })}
            variant="flat"
            className="-mt-2 mb-7 w-full @4xl:mb-0 @4xl:mt-0 @4xl:w-auto"
          >
            <PiPlusBold className="me-1.5 h-4 w-4"/> {t('department.actions.add')}
          </Button>
        </div>
      </div>
    </FormGroup>
  );
}