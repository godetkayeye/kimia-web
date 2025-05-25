'use client';

import React, {useState} from 'react';
import {Controller, SubmitHandler} from 'react-hook-form';
import {Button, Checkbox, Input, Text, Textarea, Title} from 'rizzui';
import cn from '@core/utils/class-names';
import {Form} from '@core/ui/form';
import {CreateDocumentInput} from "@/validators/create-document.schema";
import {useRouter} from "next/navigation";
import {routes} from "@/config/routes";
import {CreateDepartmentInput, createDepartmentSchema} from "@/validators/create-department.schema";
import {AddActionsItem} from "@shared/departments/create/addActionItem";
import {toast} from "react-hot-toast";
import {useCreateDepartmentMutation, useUpdateDepartmentMutation} from "@core/services/departmentQuery";

function HorizontalFormBlockWrapper(
    {
        title,
        description,
        children,
        className,
        isModalView = true
    }: React.PropsWithChildren<{
        title: string;
        description?: string;
        className?: string;
        isModalView?: boolean;
    }>
) {
    return (
        <div
            className={cn(className, isModalView ? '@5xl:grid @5xl:grid-cols-6' : ' ')}
        >
            {isModalView && (
                <div className="col-span-2 mb-6 pe-4 @5xl:mb-0">
                    <Title as="h6" className="font-semibold">
                        {title}
                    </Title>
                    <Text className="mt-1 text-sm text-gray-500">{description}</Text>
                </div>
            )}

            <div className={cn('grid grid-cols-2 gap-3 @lg:gap-4 @2xl:gap-5', isModalView ? 'col-span-4' : ' ')}>
                {children}
            </div>
        </div>
    );
}


export default function CreateDepartment({id, item, isModalView = true}: {
    id?: string;
    isModalView?: boolean;
    item?: CreateDepartmentInput;
}) {
    const router = useRouter();
    const [createDepartment, {isLoading}] = useCreateDepartmentMutation();
    const [updateDepartment, {isLoading: isLoadingUpdate}] = useUpdateDepartmentMutation();
    const [reset, setReset] = useState({});

    const onSubmit: SubmitHandler<CreateDocumentInput> = async (data: CreateDepartmentInput) => {
        try {
            if (id)
                await updateDepartment({id, data}).unwrap()
            else
                await createDepartment(data).unwrap()

            setReset({})

            toast.success(`Département ${id ? 'modifiée' : 'créé'}  avec succès!`);
            router.push(routes.departments.list);
        } catch (error) {
            console.error("Erreur lors de l'envoi du formulaire: ", error);
        }
    }

    return (
        <Form<CreateDepartmentInput>
            validationSchema={createDepartmentSchema}
            resetValues={reset}
            onSubmit={onSubmit}
            useFormProps={{
                mode: 'onChange',
                defaultValues: item,
            }}
            className="isomorphic-form flex flex-grow flex-col @container"
        >
            {({register, control, watch, formState: {errors}}) => (
                <>
                    <div className="flex-grow pb-10">
                        <div
                            className={cn(
                                'grid grid-cols-1',
                                isModalView
                                    ? 'grid grid-cols-1 gap-8 divide-y divide-dashed divide-gray-200 @2xl:gap-10 @3xl:gap-12 [&>div]:pt-7 first:[&>div]:pt-0 @2xl:[&>div]:pt-9 @3xl:[&>div]:pt-11'
                                    : 'gap-5'
                            )}
                        >
                            <HorizontalFormBlockWrapper
                                title="Informations générales"
                                description="Renseigner toutes les informations sur le département."
                                isModalView={isModalView}
                            >
                                <Input
                                    label="Nom du département"
                                    {...register('name')}
                                    className="col-span-full"
                                    error={errors.name?.message}
                                />

                                <Textarea
                                    label="Description du département"
                                    {...register('description')}

                                    className="col-span-full"
                                    error={errors.description?.message}
                                />

                                <Controller
                                    name="isActive"
                                    control={control}
                                    render={({field: {value, onChange}}) => (
                                        <Checkbox
                                            value={`${value}`}
                                            checked={value}
                                            onChange={onChange}
                                            label="Rendre actif le département"
                                            className="col-span-full"
                                        />
                                    )}
                                />
                            </HorizontalFormBlockWrapper>
                            <AddActionsItem
                                watch={watch}
                                control={control}
                                register={register}
                                errors={errors}
                            />
                        </div>
                    </div>

                    <div
                        className={cn(
                            'sticky bottom-0 z-40 flex items-center justify-end gap-3 @lg:gap-4 @xl:grid @xl:auto-cols-max @xl:grid-flow-col',
                            isModalView ? '-mx-10 -mb-7 px-10 py-5' : 'py-1'
                        )}
                    >
                        <Button type="submit" isLoading={isLoading || isLoadingUpdate} className="w-full @xl:w-auto">
                            {id ? 'Modifier' : 'Enregistrer'}
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
