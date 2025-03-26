import {CreateTaskInput} from "@/validators/create-task.schema.ts";

export function defaultValues(task?: CreateTaskInput): CreateTaskInput {
    return {
        name: task?.name ?? '',
        description: task?.description ?? '',
        priority: task?.priority ?? '',
        complexity: task?.complexity ?? '',
        startDate: task?.dueDate ?? undefined,
        dueDate: task?.dueDate ?? undefined,
        assignments: task?.assignments ?? [],
        cost: task?.cost ?? {
            isBudgeted: task?.cost?.isBudgeted ?? false,
            budgetedCost: task?.cost?.budgetedCost ?? undefined,
            isEngaged: task?.cost?.isEngaged ?? false,
            actualCost: task?.cost?.actualCost ?? undefined,
            comments: task?.cost?.comments ?? undefined,
        },
    };
}
