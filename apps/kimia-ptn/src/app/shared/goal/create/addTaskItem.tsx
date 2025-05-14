'use client';

import {Button, Input} from 'rizzui';
import {useFieldArray} from 'react-hook-form';
import React, {useEffect, useState} from 'react';
import {PiPlusBold, PiTrashBold} from 'react-icons/pi';
import {FormBlockWrapper} from '@/app/shared/invoice/form-utils';
import {useGetOfficesQuery} from "@/services/officeQuery.ts";

interface Option {
    value: string;
    label: string;
}

export function AddTaskItem({watch, register, control, errors}: any) {
    const {fields, append, remove} = useFieldArray({
        control,
        name: 'tasks',
    });

    console.log(fields)
    return (
        <FormBlockWrapper
            title={'Liste des données'}
            description={"Ajouter ou completer les inputs en rapport à l'objectif."}
            className="pt-7  @2xl:pt-9 @3xl:pt-11"
        >
            <div className="col-span-2 @container">
                {fields.map((field: any, index) => (
                    <div
                        key={field.id}
                        className="mb-8 grid grid-cols-1 items-start rounded-lg border border-muted p-4 shadow @md:p-5 @xl:p-6"
                    >
                        <div
                            className="grid w-full items-start gap-3 @md:grid-cols-3 @lg:gap-4 @xl:grid-cols-3 @2xl:gap-5 @4xl:grid-cols-3">
                            <div className={"col-span-3"}>
                                <Input
                                    label="Intitulé de l'indicateur"
                                    placeholder="Intitulé de l'indicateur"
                                    {...register(`tasks.${index}.label`)}
                                    defaultValue={field.label} // Use field.label as initial value
                                    error={errors?.action?.[index]?.label?.message}
                                />
                            </div>
                            <Input
                                label="Réalisé"
                                placeholder="Réalisé"
                                {...register(`tasks.${index}.dataset[0]`)}
                                defaultValue={field.dataset[0]} // Use field.label as initial value
                                error={errors?.action?.[index]?.label?.message}
                            />

                            <Input
                                label="En cours"
                                placeholder="En cours"
                                {...register(`tasks.${index}.dataset[1]`)}
                                defaultValue={field.dataset[1]} // Use field.label as initial value
                                error={errors?.action?.[index]?.label?.message}
                            />

                            <Input
                                label="Objectif"
                                placeholder="Objectif"
                                {...register(`tasks.${index}.dataset[2]`)}
                                defaultValue={field.dataset[2]} // Use field.label as initial value
                                error={errors?.action?.[index]?.label?.message}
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
                        onClick={() => append({label: '', dataset: ["", "", ""]})}
                        variant="flat"
                        className="-mt-2 mb-7 w-full @4xl:mb-0 @4xl:mt-0 @4xl:w-auto"
                    >
                        <PiPlusBold className="me-1.5 h-4 w-4"/> Ajouter une données
                    </Button>
                </div>
            </div>
        </FormBlockWrapper>
    );
}
