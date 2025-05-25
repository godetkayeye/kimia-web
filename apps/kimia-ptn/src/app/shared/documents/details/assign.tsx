import {useModal} from '@/app/shared/modal-views/use-modal';
import {PiXBold} from 'react-icons/pi';
import {ActionIcon, Button, Select, Textarea, Title} from 'rizzui';
import {Form} from "@core/ui/form";
import {Controller, SubmitHandler} from "react-hook-form";
import React, {useEffect, useState} from "react";
import cn from "@core/utils/class-names";
import {CreateAssignmentInput, createAssignmentSchema} from "@/validators/create-assignment.schema";
import {useCreateDocumentAssignmentMutation} from "@core/services/documentQuery";
import {toast} from "react-hot-toast";
import {useGetMembersQuery} from "@core/services/memberQuery";

interface Option {
    value: string;
    label: string;
}

export default function DocumentAssignment({document, status}: { document: any; status?: string; }) {
    const [createDocumentAssignment, {isLoading}] = useCreateDocumentAssignmentMutation();
    const {data: members = [], isLoading: isLoadingUsers} = useGetMembersQuery({});
    const [userOptions, setUserOptions] = useState<Option[]>([]);
    const [reset, setReset] = useState({});
    const {closeModal} = useModal();

    useEffect(() => {
        if (members && members.length > 0) {
            const options = members.map((member: any) => ({
                value: `api/members/${member.id}`,
                label: `${member.firstName} ${member.lastName} (${member?.office?.label})`,
            }));
            setUserOptions(options);
        }
    }, [members, isLoadingUsers]);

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
