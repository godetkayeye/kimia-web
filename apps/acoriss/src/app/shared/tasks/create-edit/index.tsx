'use client';

import {useEffect, useState} from 'react';
import toast from 'react-hot-toast';
import {Element} from 'react-scroll';
import {zodResolver} from '@hookform/resolvers/zod';
import {SubmitHandler, useForm, FormProvider} from 'react-hook-form';
import FormFooter from '@core/components/form-footer';
import FormTaskInfo from '@/app/shared/tasks/create-edit/form-task-info';
import FormTimeManagementInfo from '@/app/shared/tasks/create-edit/form-time-management-info';
import FormAssignedUsersInfo from '@/app/shared/tasks/create-edit/form-assigned-users-info';
import FormCostInfo from "@/app/shared/tasks/create-edit/form-cost-info";
import FormNav, {FormParts} from '@/app/shared/tasks/create-edit/form-nav';
import cn from '@core/utils/class-names';
import {useLayout} from '@/layouts/use-layout';
import {LAYOUT_OPTIONS} from '@/config/enums';
import {CreateTaskInput, taskFormSchema} from "@/validators/create-task.schema.ts";
import {useRouter} from "next/navigation";
import {useCreateTaskMutation} from "@/services/taskQuery.ts";

const MAP_STEP_TO_COMPONENT = {
    [FormParts.TaskInfo]: FormTaskInfo,
    [FormParts.TimeManagementInfo]: FormTimeManagementInfo,
    [FormParts.AssignedUsersInfo]: FormAssignedUsersInfo,
    [FormParts.CostInfo]: FormCostInfo,
};

interface IndexProps {
    id?: string;
    task?: CreateTaskInput;
    loading?: boolean;
    className?: string;
}

export default function CreateEditTask({id, task, loading, className}: IndexProps) {
    const {layout} = useLayout();
    const [createTask, {isLoading, error}] = useCreateTaskMutation();
    const [reset, setReset] = useState({});
    const router = useRouter();

    const methods = useForm({
        defaultValues: task,
        resolver: zodResolver(taskFormSchema),
    })

    useEffect(() => {
        if (task)
            methods.reset(task);
    }, [task, methods])

    const onSubmit: SubmitHandler<CreateTaskInput> = async (data) => {
        try {
            const response = await createTask({
                ...data,
                cost: {...data.cost, type: 'task'},
            }).unwrap();

            if (response) {
                toast.success(`Tâche ${id ? 'modifiée' : 'créée'} avec succès !`);
                router.push('/app/tasks/list');
            }
        } catch (err) {
            toast.error(`Erreur lors de la ${id ? 'modification' : 'création'} de la tâche.`);
        }
    };

    return (
        <div className="@container">
            <FormNav className={cn(layout === LAYOUT_OPTIONS.BERYLLIUM && '2xl:top-[72px]')}/>
            <FormProvider {...methods}>
                <form
                    className={cn('mt-6', className)}
                    onSubmit={methods.handleSubmit(onSubmit)}
                >
                    <div className="mb-10 grid gap-7 divide-y divide-dashed divide-gray-200 @2xl:gap-9 @3xl:gap-11">
                        {Object.entries(MAP_STEP_TO_COMPONENT).map(([key, Component]) => (
                            <Element
                                key={key}
                                name={FormParts[key as keyof typeof FormParts]}
                            >
                                <Component className="pt-7 @2xl:pt-9 @3xl:pt-11"/>
                            </Element>
                        ))}
                    </div>
                    <FormFooter
                        isLoading={isLoading}
                        submitBtnText={id ? 'Modifier' : 'Créer'}
                    />
                </form>
            </FormProvider>
        </div>
    );
}
