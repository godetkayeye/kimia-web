'use client';

import React, {useState} from 'react';
import {SubmitHandler} from 'react-hook-form';
import {Button, Input, Text, Textarea, Title} from 'rizzui';
import cn from '@core/utils/class-names';
import {Form} from '@core/ui/form';
import {CreateDocumentInput} from "@/validators/create-document.schema.ts";
import {useRouter} from "next/navigation";
import {routes} from "@/config/routes.ts";
import {toast} from "react-hot-toast";
import {CreateGoalInput, createGoalSchema} from "@/validators/create-goal.schema.ts";
import {AddTaskItem} from "@shared//goal/create/addTaskItem.tsx";
import {useCreateGoalMutation, useUpdateGoalMutation} from "@/services/goalQuery.ts";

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


export default function CreateGoal({id, item, isModalView = true}: {
    id?: string;
    isModalView?: boolean;
    item?: CreateGoalInput;
}) {
    const router = useRouter();
    const [createGoal, {isLoading}] = useCreateGoalMutation();
    const [updateGoal, {isLoading: isLoadingUpdate}] = useUpdateGoalMutation();
    const [reset, setReset] = useState({});

    const onSubmit: SubmitHandler<CreateDocumentInput> = async (data: CreateGoalInput) => {
        try {
            if (id)
                await updateGoal({id, data: data}).unwrap()
            else
                await createGoal(data).unwrap()

            setReset({})

            toast.success(`Objectif ${id ? 'modifié' : 'créé'}  avec succès!`);
            router.push(routes.goal.list);
        } catch (error) {
            console.error("Erreur lors de l'envoi du formulaire: ", error);
        }
    }

    return (
        <Form<CreateGoalInput>
            validationSchema={createGoalSchema}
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
                                description="Ajoutez ou complétez les informations générales relatives à l'objectif."
                                isModalView={isModalView}
                            >
                                <Input
                                    label="Titre de l'objectif"
                                    {...register('label')}
                                    className="col-span-full"
                                    placeholder={"Titre de l'objectif"}
                                    error={errors.label?.message}
                                />

                                <Textarea
                                    label="Description de l'objectif"
                                    {...register('description')}
                                    placeholder={"Description de l'objectif"}
                                    className="col-span-full"
                                    error={errors.description?.message}
                                />

                            </HorizontalFormBlockWrapper>
                            <AddTaskItem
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
