'use client';

import React, {useEffect, useState} from 'react';
import {Controller, SubmitHandler} from 'react-hook-form';
import {Button, Input, Select, Text, Title} from 'rizzui';
import cn from '@core/utils/class-names';
import {Form} from '@core/ui/form';
import {CreateDocumentInput, createDocumentSchema} from "@/validators/create-document.schema.ts";
import {useCreateDocumentMutation, useUpdateDocumentMutation} from "@/services/documentQuery.ts";
import {useRouter} from "next/navigation";
import {priorities, types} from "@shared//document/select-options.ts";
import UploadZone from "@core/ui/file-upload/upload-zone.tsx";
import {routes} from "@/config/routes.ts";
import {useGetOfficesQuery} from "@/services/officeQuery.ts";
import {useSession} from "next-auth/react";
import {updateDocumentSchema} from "@/validators/update-document.schema.ts";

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

interface Option {
    value: string;
    label: string;
}

function jsonToFormData<T>(json: T): FormData {
    const formData = new FormData();

    Object.keys(json).forEach((key) => {
        const value = (json as Record<string, any>)[key];

        if (Array.isArray(value)) {
            value.forEach((item) => {
                formData.append(key, item);
            });
        } else if (value instanceof File) {
            formData.append(key, value);
        } else {
            formData.append(key, String(value));
        }
    });

    return formData;
}


export default function CreateDocument({id, document, isModalView = true}: {
    id?: string;
    isModalView?: boolean;
    document?: CreateDocumentInput;
}) {
    const router = useRouter();
    const {data: session} = useSession();
    const [createDocument, {isLoading}] = useCreateDocumentMutation();
    const [updateDocument, {isLoading: isUpdateLoading}] = useUpdateDocumentMutation();
    const {data: offices, isLoading: officesIsLoading} = useGetOfficesQuery({});
    const [officeOptions, setOfficeOptions] = useState<Option[]>([]);
    const [file, setFile] = useState<File[]>([]);
    const [reset, setReset] = useState({});

    useEffect(() => {
        if (offices && offices.length > 0) {
            const options = offices.map((office: any) => ({
                value: `api/offices/${office.id}`,
                label: office.label,
            }));
            setOfficeOptions(options);
        }
    }, [offices, officesIsLoading]);

    const onSubmit: SubmitHandler<CreateDocumentInput> = async (data: CreateDocumentInput) => {
        try {
            let response;

            if (id)
                response = await updateDocument({id, data}).unwrap();
            else {
                const formData = jsonToFormData({...data, file: file[0]});
                response = await createDocument(formData).unwrap();
            }

            setReset({});
            setFile([]);

            router.push(routes.document.view(response.id));
        } catch (error) {
            console.error("Erreur lors de l'envoi du formulaire :", error);
        }
    }

    return (
        <Form<CreateDocumentInput>
            validationSchema={id ? updateDocumentSchema : createDocumentSchema}
            resetValues={reset}
            onSubmit={onSubmit}
            useFormProps={{
                mode: 'onChange',
                defaultValues: document,
            }}
            className="isomorphic-form flex flex-grow flex-col @container"
        >
            {({register, control, getValues, formState: {errors}}) => (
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
                                title="Détails du document"
                                description="Renseignez les informations de base sur le document."
                                isModalView={isModalView}
                            >
                                <Input
                                    label="Titre du document"
                                    {...register('label')}
                                    className="col-span-full"
                                    error={errors.label?.message}
                                />
                            </HorizontalFormBlockWrapper>

                            <HorizontalFormBlockWrapper
                                title="Informations de classification"
                                description="Définissez le type de document et sa priorité."
                                isModalView={isModalView}
                            >
                                <Controller
                                    control={control}
                                    name="type"
                                    render={({field: {value, onChange}}) => (
                                        <Select
                                            label="Type du document"
                                            value={value}
                                            onChange={onChange}
                                            options={types}
                                            getOptionValue={(option) => option.value}
                                            displayValue={(selected) => types.find((t) => t.value === selected)?.label}
                                            error={errors.type?.message}
                                        />
                                    )}
                                />
                                {session?.user?.roles?.includes("ROLE_DOCUMENT_PRIORITY") && (
                                    <Controller
                                        control={control}
                                        name="priority"
                                        render={({field: {value, onChange}}) => (
                                            <Select
                                                label="Priorité"
                                                value={value}
                                                onChange={onChange}
                                                options={priorities}
                                                getOptionValue={(option) => option.value}
                                                displayValue={(selected) =>
                                                    priorities.find((p) => p.value === selected)?.label
                                                }
                                                error={errors.priority?.message}
                                            />
                                        )}
                                    />
                                )}
                            </HorizontalFormBlockWrapper>
                            {session?.user?.roles?.includes("ROLE_ADMIN") && (
                                <HorizontalFormBlockWrapper
                                    title="Expédition"
                                    description="Choisir où envoyer le document."
                                    isModalView={isModalView}
                                >
                                    <Controller
                                        control={control}
                                        name="office"
                                        render={({field: {value, onChange}}) => (
                                            <Select
                                                label="Destination du document"
                                                labelClassName="text-gray-900"
                                                options={officeOptions}
                                                value={officeOptions.find(option => option.value === value) || null}
                                                onChange={(selectedOption) => onChange(selectedOption)}
                                                getOptionValue={(option) => option.value}
                                                error={errors?.type?.message as string}
                                            />
                                        )}
                                    />
                                </HorizontalFormBlockWrapper>
                            )}
                            {!id && (
                                <HorizontalFormBlockWrapper
                                    title="Ajouter un fichier"
                                    description="Glissez-déposez ou sélectionnez un fichier pour le téléverser."
                                    isModalView={isModalView}
                                >
                                    <UploadZone
                                        className="col-span-full"
                                        name="file"
                                        getValues={getValues}
                                        setValue={(value: File[]) => setFile(value)}
                                    />
                                </HorizontalFormBlockWrapper>
                            )}
                        </div>
                    </div>

                    <div
                        className={cn(
                            'sticky bottom-0 z-40 flex items-center justify-end gap-3 bg-gray-0/10 backdrop-blur @lg:gap-4 @xl:grid @xl:auto-cols-max @xl:grid-flow-col',
                            isModalView ? '-mx-10 -mb-7 px-10 py-5' : 'py-1'
                        )}
                    >
                        <Button type="submit" isLoading={isLoading || isUpdateLoading} className="w-full @xl:w-auto">
                            {id ? 'Modifier' : 'Enregistrer'}
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
