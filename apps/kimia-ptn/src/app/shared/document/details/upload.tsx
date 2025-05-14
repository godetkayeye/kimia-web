import {useModal} from '@/app/shared/modal-views/use-modal';
import {PiXBold} from 'react-icons/pi';
import {ActionIcon, Button, Input, Title} from 'rizzui';
import {Form} from "@core/ui/form.tsx";
import {SubmitHandler} from "react-hook-form";
import React, {useState} from "react";
import cn from "@core/utils/class-names.ts";
import {toast} from "react-hot-toast";
import {useUploadDocumentMutation} from "@/services/documentQuery.ts";
import UploadZone from "@core/ui/file-upload/upload-zone.tsx";
import {UploadDocumentInput, uploadDocumentSchema} from "@/validators/upload-document.schema.ts";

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

export default function UploadDocument({document}: { document: any; }) {
    const [uploadDocument, {isLoading}] = useUploadDocumentMutation();
    const [file, setFile] = useState<File[]>([]);
    const [reset, setReset] = useState({});
    const {closeModal} = useModal();

    const onSubmit: SubmitHandler<UploadDocumentInput> = async (data) => {
        try {
            const formData = jsonToFormData({
                ...data,
                file: file[0],
                document: `api/documents/${document.id}`
            });

            await uploadDocument(formData).unwrap();

            setReset({});
            setFile([]);

            closeModal()
            toast.success(`Fichier importé !`);
        } catch (e) {
            toast.error(`Erreur lors de l'envoi`);
        }
    };

    return (
        <div className="block">
            <div className="flex items-center justify-between border-b border-gray-200 p-5 md:p-7">
                <Title
                    as="h4"
                    className="font-lexend text-lg font-semibold md:text-xl"
                >
                    Importer un fichier
                </Title>
                <ActionIcon
                    size="sm"
                    variant="text"
                    onClick={() => closeModal()}
                    className="p-0 text-gray-500 hover:!text-gray-900"
                >
                    <PiXBold className="size-5"/>
                </ActionIcon>
            </div>
            <div className="m-auto p-4 md:px-7 md:py-5">
                <Form<UploadDocumentInput>
                    validationSchema={uploadDocumentSchema}
                    resetValues={reset}
                    onSubmit={onSubmit}
                    useFormProps={{
                        mode: 'onChange',
                        defaultValues: {
                            file: [],
                        },
                    }}
                    className="grid grid-cols-1 gap-5 @container md:grid-cols-2 [&_label]:font-medium"
                >
                    {({register, control, getValues, formState: {errors}}) => (
                        <>
                            <Input
                                label="Titre du document"
                                {...register('label')}
                                className="col-span-full"
                                error={errors.label?.message}
                            />
                            <UploadZone
                                className="col-span-full"
                                name="file"
                                label="Fichier"
                                getValues={getValues}
                                setValue={(value: File[]) => setFile(value)}
                            />
                            <div className={cn('col-span-full grid grid-cols-2 gap-4 pt-5')}>
                                <Button
                                    variant="outline"
                                    className="w-full @xl:w-auto dark:hover:border-gray-400"
                                    onClick={() => closeModal()}
                                >
                                    Annuler
                                </Button>
                                <Button
                                    type="submit"
                                    className="hover:gray-700 w-full @xl:w-auto"
                                    isLoading={isLoading}
                                >
                                    Importer
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </div>
    );
}
