'use client';

import {useState} from 'react';
import {Controller, SubmitHandler} from 'react-hook-form';
import {Button, Input, Text, Textarea, Title} from 'rizzui';
import cn from '@core/utils/class-names';
import {Form} from '@core/ui/form';
import {ProjectFormInput, projectFormSchema} from "@/validators/create-project.schema.ts";
import {DatePicker} from "@core/ui/datepicker.tsx";
import {useCreateProjectMutation} from "@/services/projectQuery.ts";
import {useRouter} from "next/navigation";

function HorizontalFormBlockWrapper({
    title,
    description,
    children,
    className,
    isModalView = true,
}: React.PropsWithChildren<{
    title: string;
    description?: string;
    className?: string;
    isModalView?: boolean;
}>) {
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

export default function CreateProject({id, project, isModalView = true,}: {
    id?: string;
    isModalView?: boolean;
    project?: ProjectFormInput;
}) {
    const router = useRouter()
    const [createProject, {isLoading, error}] = useCreateProjectMutation();
    const [reset, setReset] = useState({});

    const onSubmit: SubmitHandler<ProjectFormInput> = async (data) => {
        try {
            const actualBudget = data.actualBudget
            const response = await createProject({...data, actualBudget: actualBudget}).unwrap();
            console.log('createProject data ->', data);
            setReset({
                name: '',
                description: '',
                actualBudget: 0,
                startDate: null,
                plannedEndDate: null
            });
            if (response)
                router.push('/app/self');
        } catch (err) {
            console.error('Login failed: ', err);
        }
    };

    return (
        <Form<ProjectFormInput>
            validationSchema={projectFormSchema}
            resetValues={reset}
            onSubmit={onSubmit}
            useFormProps={{
                mode: 'onChange',
                defaultValues: project,
            }}
            className="isomorphic-form flex flex-grow flex-col @container"
        >
            {({register, control, getValues, setValue, formState: {errors}}) => (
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
                                title={'Informations'}
                                description="Renseignez les informations de votre projet."
                                isModalView={isModalView}
                            >
                                <Input
                                    label="Nom du projet"
                                    {...register('name')}
                                    className="col-span-full"
                                    error={errors.name?.message}
                                />
                                <Textarea
                                    label="Description"
                                    {...register('description')}
                                    className="col-span-full"
                                    error={errors.description?.message}
                                />
                            </HorizontalFormBlockWrapper>
                            <HorizontalFormBlockWrapper
                                title="Budget"
                                description="Indiquez les détails concernant votre budget."
                                isModalView={isModalView}
                            >
                                <Input
                                    label="Budget"
                                    {...register('actualBudget')}
                                    className="col-span-full"
                                    error={errors.actualBudget?.message as string}
                                    prefix={'$'}
                                    type="number"
                                />
                            </HorizontalFormBlockWrapper>
                            <HorizontalFormBlockWrapper
                                title="Date"
                                description="Spécifiez les informations relatives à la date."
                                isModalView={isModalView}
                            >
                                <Controller
                                    name="startDate"
                                    control={control}
                                    render={({field: {value, onChange, onBlur}}) => (
                                        <DatePicker
                                            inputProps={{label: 'Date de début'}}
                                            placeholderText="Sélectionner une date"
                                            dateFormat="dd/MM/yyyy"
                                            onChange={onChange}
                                            onBlur={onBlur}
                                            selected={value}
                                        />
                                    )}
                                />
                                <Controller
                                    name="plannedEndDate"
                                    control={control}
                                    render={({field: {value, onChange, onBlur}}) => (
                                        <DatePicker
                                            inputProps={{label: 'Date de fin prévue'}}
                                            placeholderText="Sélectionner une date"
                                            dateFormat="dd/MM/yyyy"
                                            onChange={onChange}
                                            onBlur={onBlur}
                                            selected={value}
                                        />
                                    )}
                                />
                            </HorizontalFormBlockWrapper>
                        </div>
                    </div>

                    <div
                        className={cn(
                            'sticky bottom-0 z-40 flex items-center justify-end gap-3 bg-gray-0/10 backdrop-blur @lg:gap-4 @xl:grid @xl:auto-cols-max @xl:grid-flow-col',
                            isModalView ? '-mx-10 -mb-7 px-10 py-5' : 'py-1'
                        )}
                    >
                        <Button variant="outline" className="w-full @xl:w-auto">
                            Save as Draft
                        </Button>
                        <Button type="submit" isLoading={isLoading} className="w-full @xl:w-auto">
                            {id ? 'Modifier' : 'Créer'}
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
