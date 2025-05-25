'use client';

import React, {useState} from 'react';
import {Controller, SubmitHandler} from 'react-hook-form';
import {Button, Input, Switch, Textarea} from 'rizzui';
import {Form} from '@core/ui/form';
import {useModal} from '@/app/shared/modal-views/use-modal';
import {
    useCreateDocumentTypeMutation,
    useUpdateDocumentTypeMutation
} from '@core/services/documentTypeQuery';
import {CreateDocumentTypeInput, createDocumentTypeSchema} from '@/validators/create-document-type.schema';
import {UpdateDocumentTypeInput, updateDocumentTypeSchema} from '@/validators/update-document-type.schema';
import {toast} from "react-hot-toast";

export default function CreateDocumentType({
    id,
    documentType,
}: {
    id?: string;
    documentType?: any;
}) {
    const {closeModal} = useModal();
    const [createDocumentType, {isLoading: isCreating}] = useCreateDocumentTypeMutation();
    const [updateDocumentType, {isLoading: isUpdating}] = useUpdateDocumentTypeMutation();
    const [reset, setReset] = useState({});

    const onSubmit: SubmitHandler<CreateDocumentTypeInput | UpdateDocumentTypeInput> = async (data) => {
        try {
            if (id) {
                await updateDocumentType({id, data: data as UpdateDocumentTypeInput}).unwrap();
                toast.success('Type de document mis à jour avec succès');
            } else {
                await createDocumentType(data as CreateDocumentTypeInput).unwrap();
                toast.success('Type de document créé avec succès');
            }
            setReset({});
            closeModal();
        } catch (error) {
            console.error('Erreur lors de l\'envoi du formulaire:', error);
            toast.error(`Une erreur est survenue : ${error}`);
        }
    };

    return (
        <div className="m-auto p-4 md:p-6 lg:p-8">
            <h2 className="mb-6 text-center text-2xl font-semibold">
                {id ? 'Modifier le type de document' : 'Créer un type de document'}
            </h2>
            <Form<CreateDocumentTypeInput | UpdateDocumentTypeInput>
                validationSchema={id ? updateDocumentTypeSchema : createDocumentTypeSchema}
                resetValues={reset}
                onSubmit={onSubmit}
                useFormProps={{
                    mode: 'onChange',
                    defaultValues: documentType,
                }}
                className="isomorphic-form flex flex-grow flex-col @container"
            >
                {({register, control, formState: {errors}}) => (
                    <>
                        <div className="flex-grow pb-10">
                            <div className="grid grid-cols-1 gap-4">
                                <Input
                                    label="Nom"
                                    placeholder="Entrez le nom du type de document"
                                    {...register('name')}
                                    error={errors.name?.message}
                                />
                                
                                <Input
                                    label="Code"
                                    placeholder="Entrez le code du type de document"
                                    {...register('code')}
                                    error={errors.code?.message}
                                />
                                
                                <Textarea
                                    label="Description"
                                    placeholder="Entrez une description"
                                    {...register('description')}
                                    error={errors.description?.message}
                                    textareaClassName="h-20"
                                />
                                
                                <Controller
                                    name="isActive"
                                    control={control}
                                    render={({field: {value, onChange}}) => (
                                        <div className="flex items-center justify-between">
                                            <label className="block text-sm font-medium text-gray-900">
                                                Actif
                                            </label>
                                            <Switch
                                                checked={value}
                                                onChange={onChange}
                                            />
                                        </div>
                                    )}
                                />
                            </div>
                        </div>
                        
                        <div className="flex items-center justify-end gap-3">
                            <Button
                                variant="outline"
                                onClick={closeModal}
                                className="w-full @xl:w-auto"
                            >
                                Annuler
                            </Button>
                            <Button
                                type="submit"
                                isLoading={isCreating || isUpdating}
                                className="w-full @xl:w-auto"
                            >
                                {id ? 'Mettre à jour' : 'Créer'}
                            </Button>
                        </div>
                    </>
                )}
            </Form>
        </div>
    );
}