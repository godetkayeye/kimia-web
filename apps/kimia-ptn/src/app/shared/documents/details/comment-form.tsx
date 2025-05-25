import {Button, Input, Select, Text} from "rizzui";
import {PiPaperPlaneTiltFill} from "react-icons/pi";
import {useCreateDocumentCommentMutation} from "@core/services/documentQuery";
import {useRouter} from "next/navigation";
import {routes} from "@/config/routes";
import React, {useEffect, useState} from "react";
import {Controller, SubmitHandler} from "react-hook-form";
import {Form} from "@core/ui/form";
import {CreateCommentInput, createCommentSchema} from "@/validators/create-comment.schema";
import {useGetDepartmentsQuery} from "@core/services/departmentQuery";

interface Option {
    value: string;
    label: string;
}

const scopes = [
    {
        value: 'global',
        label: 'Global',
    },
    {
        value: 'office',
        label: 'Département',
    },
    {
        value: 'user',
        label: 'Utilisateur',
    }
]

export default function DocumentCommentForm({document}: { document: any }) {
    const [createDocumentComment, {isLoading, error}] = useCreateDocumentCommentMutation();
    const {data: departments = [], isLoading: isLoadingDepartments, error: errorDepartments} = useGetDepartmentsQuery();
    const [departmentOptions, setDepartmentOptions] = useState<Option[]>([]);
    const [comment, setComment] = useState('');
    const [reset, setReset] = useState({});
    const router = useRouter();

    useEffect(() => {
        if (departments && departments.length > 0) {
            const options = departments.map((department: any) => ({
                value: `api/departments/${department.id}`,
                label: department.name,
            }));
            setDepartmentOptions([...scopes, ...options]);
        }
    }, [departments, isLoadingDepartments])


    const onSubmit: SubmitHandler<CreateCommentInput> = async (data: any) => {
        try {
            await createDocumentComment({...data, document: `api/documents/${document.id}`}).unwrap();
            setReset({});
            setComment('')
            router.push(routes.documents.comment(document.id));
        } catch (err) {
            console.error('Error submitting form:', err);
        }
    }

    return (
        <Form<CreateCommentInput>
            validationSchema={createCommentSchema}
            resetValues={reset}
            onSubmit={onSubmit}
            useFormProps={{
                mode: 'onChange',
                defaultValues: {
                    message: '',
                    scope: [
                        {
                            type: "global",
                            ids: []
                        }
                    ]
                },
            }}
            className="flex flex-col"
        >
            {({register, control, getValues, setValue, formState: {errors}}) => (
                <>
                    <div className="gap-2 space-y-3 p-4 bg-white dark:bg-gray-100 border-t border-muted sticky mt-5">
                        <div className="flex flex-row justify-between gap-2 items-center">
                            <Text className="font-semibold text-gray-900">Laisser un commentaire</Text>
                            <Controller
                                control={control}
                                name="scope"
                                render={({field: {value, onChange}}) => (
                                    <Select
                                        options={scopes}
                                        value={scopes.find(option => option.value === value[0].type) || null}
                                        onChange={(selectedOption) => onChange([{type: selectedOption, ids: []}])}
                                        placeholder="Sélectionner la portée"
                                        className="w-[175px]"
                                        variant="text"
                                        size="sm"
                                        getOptionValue={(option: any) => option.value}
                                    />
                                )}
                            />
                        </div>
                        <div
                            className="flex items-end gap-2 bottom-0 inset-x-0 ">
                            <Input
                                className="grow"
                                {...register('message')}
                                placeholder="Ecrirez votre commentaire..."
                                value={comment}
                                onChange={e => setComment(e.target.value)}
                            />
                            <Button type="submit" isLoading={isLoading}>
                                <PiPaperPlaneTiltFill className="size-5"/>
                            </Button>
                        </div>
                    </div>
                </>
            )}
        </Form>
    )
}
