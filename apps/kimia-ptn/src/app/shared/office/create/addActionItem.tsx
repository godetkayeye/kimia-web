'use client';

import {Button, Input, Select} from 'rizzui';
import {Controller, useFieldArray} from 'react-hook-form';
import React, {useEffect, useState} from 'react';
import {PiPlusBold, PiTrashBold} from 'react-icons/pi';
import {FormBlockWrapper} from '@/app/shared/invoice/form-utils';
import {useGetOfficesQuery} from "@/services/officeQuery.ts";
import {typesList} from "@shared//office/select-options.ts";
import {statuses} from "@shared//document/select-options.ts";

interface Option {
    value: string;
    label: string;
}

export function AddActionsItem({watch, register, control, errors}: any) {
    const {fields, append, remove} = useFieldArray({
        control,
        name: 'action',
    });

    const {data: offices, isLoading: officesIsLoading} = useGetOfficesQuery({});
    const [officeOptions, setOfficeOptions] = useState<Option[]>([]);

    useEffect(() => {
        if (offices && offices.length > 0) {
            const options = offices.map((office: any) => ({
                value: office.id,
                label: office.label,
            }));
            setOfficeOptions(options);
        }
    }, [offices, officesIsLoading]);

    return (
        <FormBlockWrapper
            title={'Liste des actions'}
            description={'Ajouter les actions prévues pour ce département '}
            className="pt-7  @2xl:pt-9 @3xl:pt-11"
        >
            <div className="col-span-2 @container">
                {fields.map((field: any, index) => (
                    <div
                        key={field.id}
                        className="mb-8 grid grid-cols-1 items-start rounded-lg border border-muted p-4 shadow @md:p-5 @xl:p-6"
                    >
                        <div
                            className="grid w-full items-start gap-3 @md:grid-cols-2 @lg:gap-4 @xl:grid-cols-2 @2xl:gap-5 @4xl:grid-cols-2">
                            <Input
                                label="Nom de l'action *"
                                placeholder="Nom de l'action"
                                {...register(`action.${index}.label`)}
                                defaultValue={field.label} // Use field.label as initial value
                                error={errors?.action?.[index]?.label?.message}
                            />
                            <Controller
                                control={control}
                                name={`action.${index}.type`}
                                defaultValue={field.type}
                                render={({field: {value, onChange}}) => (
                                    <Select
                                        label="Type d'action *"
                                        labelClassName="text-gray-900"
                                        options={typesList}
                                        value={typesList.find(option => option.value === value) || null}
                                        onChange={(selectedOption: any) => onChange(selectedOption?.value)}
                                        error={errors?.action?.[index]?.type?.message}
                                        searchable
                                    />
                                )}
                            />
                            <Controller
                                control={control}
                                name={`action.${index}.requirement`}
                                defaultValue={field.requirement}
                                render={({field: {value, onChange}}) => (
                                    <Select
                                        label="Statut d'autorisation *"
                                        labelClassName="text-gray-900"
                                        options={statuses}
                                        value={statuses.find(option => option.value === value) || null}
                                        onChange={(selectedOption: any) => onChange(selectedOption?.value)}
                                        error={errors?.action?.[index]?.requirement?.message}
                                        searchable
                                    />
                                )}
                            />
                            <Controller
                                control={control}
                                name={`action.${index}.officeToSendId`}
                                defaultValue={field.officeToSendId}
                                render={({field: {value, onChange}}) => (
                                    <Select
                                        label="Département concerné (optionnel)"
                                        labelClassName="text-gray-900"
                                        options={officeOptions}
                                        value={officeOptions.find(option => option.value === value) || null}
                                        onChange={(selectedOption: any) => onChange(selectedOption?.value)}
                                        error={errors?.action?.[index]?.officeToSendId?.message}
                                        searchable
                                        clearable
                                        onClear={() => onChange(null)}
                                    />
                                )}
                            />
                            <Controller
                                control={control}
                                name={`action.${index}.statusToUpdate`}
                                defaultValue={field.statusToUpdate}
                                render={({field: {value, onChange}}) => (
                                    <Select
                                        label="Nouveau statut (optionnel)"
                                        labelClassName="text-gray-900"
                                        options={statuses}
                                        value={statuses.find(option => option.value === value) || null}
                                        onChange={(selectedOption: any) => onChange(selectedOption?.value)}
                                        error={errors?.action?.[index]?.statusToUpdate?.message}
                                        searchable
                                        clearable
                                        onClear={() => onChange(null)}
                                    />
                                )}
                            />
                        </div>
                        <Button
                            variant="text"
                            color="danger"
                            onClick={() => remove(index)}
                            className="-mx-2 -mb-1 ms-auto mt-5 h-auto px-2 py-1 font-semibold"
                        >
                            <PiTrashBold className="me-1 h-[18px] w-[18px]"/> Retirer
                        </Button>
                    </div>
                ))}
                <div className="flex w-full justify-between @4xl:flex-row @4xl:pt-6">
                    <Button
                        onClick={() => append({label: '', type: '', requirement: '', officeToSendId: '', statusToUpdate: ''})}
                        variant="flat"
                        className="-mt-2 mb-7 w-full @4xl:mb-0 @4xl:mt-0 @4xl:w-auto"
                    >
                        <PiPlusBold className="me-1.5 h-4 w-4"/> Ajouter une action
                    </Button>
                </div>
            </div>
        </FormBlockWrapper>
    );
}
