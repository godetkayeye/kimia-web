'use client';

import React, {useEffect, useState} from 'react';
import {Controller, SubmitHandler} from 'react-hook-form';
import {Button, Input, Select, Textarea} from 'rizzui';
import cn from '@core/utils/class-names';
import {Form} from '@core/ui/form';
import {CreateDocumentInput, createDocumentSchema} from "@/validators/create-document.schema";
import {useCreateDocumentMutation, useUpdateDocumentMutation} from "@core/services/documentQuery";
import {useRouter} from "next/navigation";
import {priorities} from "@shared/documents/select-options";
import UploadZone from "@core/ui/file-upload/upload-zone";
import {routes} from "@/config/routes";
import {UpdateDocumentInput, updateDocumentSchema} from "@/validators/update-document.schema";
import {useGetDepartmentsQuery} from "@core/services/departmentQuery";
import {useGetDocumentTypesQuery} from "@core/services/documentTypeQuery";
import useAuth from "@/hooks/use-auth";
import {HorizontalFormBlockWrapper} from "@core/ui/form/horizontal-form-block-wrapper";
import TagInput from "@core/components/atoms/tag-input";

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
    const {hasPermission} = useAuth();
    const [createDocument, {isLoading}] = useCreateDocumentMutation();
    const [updateDocument, {isLoading: isUpdateLoading}] = useUpdateDocumentMutation();
    const {data: departments, isLoading: departmentsIsLoading} = useGetDepartmentsQuery();
    const {data: documentTypes, isLoading: documentTypesIsLoading} = useGetDocumentTypesQuery();
    const [departmentOptions, setDepartmentOptions] = useState<Option[]>([]);
    const [documentTypeOptions, setDocumentTypeOptions] = useState<Option[]>([]);
    const [file, setFile] = useState<File[]>([]);
    const [reset, setReset] = useState({});

    useEffect(() => {
        if (departments && departments.length > 0) {
            const options = departments.map((department: any) => ({
                value: `api/departments/${department.id}`,
                label: department.name,
            }));
            setDepartmentOptions(options);
        }
    }, [departments, departmentsIsLoading]);

    useEffect(() => {
        if (documentTypes && documentTypes.length > 0) {
            const options = documentTypes.map((type: any) => ({
                value: `api/document_types/${type.id}`,
                label: type.name,
            }));
            setDocumentTypeOptions(options);
        } else {
            // Fallback aux types statiques si aucun type n'est récupéré
            //setDocumentTypeOptions(types);
        }
    }, [documentTypes, documentTypesIsLoading]);

    const onSubmit: SubmitHandler<CreateDocumentInput | UpdateDocumentInput> = async (data) => {
        try {
            console.log('data', data);
            let response;

            if (id) {
                // Pour la mise à jour, nous n'envoyons pas le fichier
                response = await updateDocument({id, data: data as UpdateDocumentInput}).unwrap();
            } else {
                // Pour la création, nous incluons le fichier
                const formData = jsonToFormData({
                    ...data,
                    file: file.length > 0 ? file[0] : undefined
                });
                response = await createDocument(formData).unwrap();
            }

            setReset({});
            setFile([]);

            router.push(routes.documents.view(response.id));
        } catch (error) {
            console.error("Erreur lors de l'envoi du formulaire :", error);
        }
    }

    return (
        <Form<CreateDocumentInput | UpdateDocumentInput>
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
                            className={cn('grid grid-cols-1', isModalView ? 'gap-8 divide-y divide-dashed divide-gray-200' : 'gap-5')}>
                            <HorizontalFormBlockWrapper
                                title="Détails du document"
                                description="Renseignez les informations de base sur le document."
                                isModalView={isModalView}
                            >
                                <Input
                                    label="Titre du document"
                                    placeholder="Entrez le titre du document"
                                    {...register('name')}
                                    className="col-span-full"
                                    error={errors.name?.message}
                                />

                                <Textarea
                                    label="Description"
                                    placeholder="Entrez une description du document"
                                    {...register('description')}
                                    className="col-span-full"
                                    error={errors.description?.message}
                                    textareaClassName="h-20"
                                />

                                <Controller
                                    control={control}
                                    name="type"
                                    render={({field: {value, onChange}}) => (
                                        <Select
                                            label="Type du document"
                                            labelClassName="text-gray-900"
                                            options={documentTypeOptions}
                                            value={value}
                                            onChange={onChange}
                                            getOptionValue={(option) => option.value}
                                            displayValue={(selected) => {
                                                const option = documentTypeOptions.find(opt => opt.value === selected);
                                                return option ? option.label : '';
                                            }}
                                            error={errors?.type?.message as string}
                                        />
                                    )}
                                />

                                <Controller
                                    control={control}
                                    name="priority"
                                    render={({field: {value, onChange}}) => (
                                        <Select
                                            label="Priorité"
                                            labelClassName="text-gray-900"
                                            options={priorities}
                                            value={value}
                                            onChange={onChange}
                                            getOptionValue={(option) => option.value}
                                            displayValue={(selected) => {
                                                const option = priorities.find(opt => opt.value === selected);
                                                return option ? option.label : '';
                                            }}
                                            error={errors?.priority?.message as string}
                                        />
                                    )}
                                />

                                <Controller
                                    control={control}
                                    name="department"
                                    render={({field: {value, onChange}}) => (
                                        <Select
                                            label="Destination du document"
                                            labelClassName="text-gray-900"
                                            options={departmentOptions}
                                            value={value}
                                            onChange={onChange}
                                            getOptionValue={(option) => option.value}
                                            displayValue={(selected) => {
                                                const option = departmentOptions.find(opt => opt.value === selected);
                                                return option ? option.label : '';
                                            }}
                                            error={errors?.department?.message as string}
                                        />
                                    )}
                                />

                                <Controller
                                    control={control}
                                    name="tags"
                                    render={({field: {value, onChange}}) => (
                                        <TagInput
                                            label="Tags"
                                            placeholder="Ajouter des tags"
                                            tags={value || []}
                                            onChange={onChange}
                                            error={errors?.tags?.message as string}
                                            setTags={onChange}
                                        />
                                    )}
                                />

                                {!id && (
                                    <div className="col-span-full">
                                        <UploadZone
                                            label="Fichier du document"
                                            name="file"
                                            getValues={getValues}
                                            setValue={(files: React.SetStateAction<File[]>) => setFile(files)}
                                            error={errors?.file?.message as string}
                                        />
                                    </div>
                                )}
                            </HorizontalFormBlockWrapper>
                        </div>
                    </div>

                    <div
                        className="sticky bottom-0 z-40 flex items-center justify-end gap-3 bg-white py-4 dark:bg-gray-50">
                        <Button
                            variant="outline"
                            className="w-full @xl:w-auto"
                            onClick={() => router.back()}
                        >
                            Annuler
                        </Button>
                        <Button
                            type="submit"
                            isLoading={isLoading || isUpdateLoading}
                            className="w-full @xl:w-auto"
                        >
                            {id ? 'Mettre à jour' : 'Créer'}
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
