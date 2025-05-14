import {useModal} from '@/app/shared/modal-views/use-modal';
import {PiXBold} from 'react-icons/pi';
import {ActionIcon, Button, Select, Textarea, Title} from 'rizzui';
import {Form} from "@core/ui/form.tsx";
import {Controller, SubmitHandler} from "react-hook-form";
import React, {useEffect, useState} from "react";
import cn from "@core/utils/class-names.ts";
import {useGetUsersQuery} from "@/services/userQuery.ts";
import {CreateAssignmentInput, createAssignmentSchema} from "@/validators/create-assignment.schema.ts";
import {useCreateDocumentAssignmentMutation} from "@/services/documentQuery.ts";
import {toast} from "react-hot-toast";

interface Option {
    value: string;
    label: string;
}

export default function DocumentAssignment({document, status}: { document: any; status?: string; }) {
    const [createDocumentAssignment, {isLoading}] = useCreateDocumentAssignmentMutation();
    const {data: users = [], isLoading: isLoadingUsers} = useGetUsersQuery({});
    const [userOptions, setUserOptions] = useState<Option[]>([]);
    const [reset, setReset] = useState({});
    const {closeModal} = useModal();

    useEffect(() => {
        if (users && users.length > 0) {
            const options = users.map((user: any) => ({
                value: `api/users/${user.id}`,
                label: `${user.firstName} ${user.lastName} (${user?.office?.label})`,
            }));
            setUserOptions(options);
        }
    }, [users, isLoadingUsers]);

    const onSubmit: SubmitHandler<CreateAssignmentInput> = async (data: any) => {
        try {
            await createDocumentAssignment({
                ...data,
                status: status,
                document: `api/documents/${document.id}`
            }).unwrap();
            setReset({});
            closeModal()
            toast.success(`Document assigné !`);
        } catch (e) {
            toast.error(`Document non assigné`);
        }
    };

    return (
        <div className="block">
            <div className="flex items-center justify-between border-b border-gray-200 p-5 md:p-7">
                <Title
                    as="h4"
                    className="font-lexend text-lg font-semibold md:text-xl"
                >
                    Assignation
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
                <Form<CreateAssignmentInput>
                    validationSchema={createAssignmentSchema}
                    resetValues={reset}
                    onSubmit={onSubmit}
                    useFormProps={{
                        mode: 'onChange',
                        defaultValues: {},
                    }}
                    className="grid grid-cols-1 gap-5 @container md:grid-cols-2 [&_label]:font-medium"
                >
                    {({register, control, formState: {errors}}) => (
                        <>
                            <Controller
                                control={control}
                                name="user"
                                render={({field: {value, onChange}}) => (
                                    <Select
                                        options={userOptions}
                                        value={userOptions.find(option => option.value === value) || null}
                                        onChange={(selectedOption) => onChange(selectedOption)}
                                        label="Membre"
                                        labelClassName="text-gray-900"
                                        dropdownClassName="!z-[1] h-auto"
                                        className="col-span-full"
                                        getOptionValue={(option: any) => option.value}
                                    />
                                )}
                            />
                            <Textarea
                                label="Commentaire"
                                placeholder="Écrivez un commentaire"
                                {...register('comment')}
                                error={errors.comment?.message}
                                textareaClassName="h-20"
                                className="col-span-full"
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
                                    Enregistrer
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </div>
    );
}
