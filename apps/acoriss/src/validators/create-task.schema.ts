import {z} from 'zod';
import {Task} from "@/types";

// form zod validation schema
export const taskFormSchema = z.object({
    id: z.number().nullable().optional(),
    name: z.string(),
    description: z.string().nullable().optional(),
    priority: z.string(),
    complexity: z.string(),
    dueDate: z.date().optional(),
    startDate: z.date().optional(),
    assignments: z.array(z.object({
        user: z.string(),
        role: z.string(),
    })).min(1, {message: 'Au moins un utilisateur doit être assigné à la tâche.'}),
    cost: z.object({
        budgetedCost: z.string().nullable().optional(), // Autorise `null` et est optionnel
        isEngaged: z.boolean(),
        actualCost: z.string().nullable().optional(), // Autorise `null` et est optionnel
        comments: z.string().nullable().optional(),   // Autorise `null` et est optionnel
    }).optional(),
});

export const taskDefaultValues = (task?: Task): CreateTaskInput => ({
    id: task?.id ?? undefined,
    name: task?.name ?? '',
    description: task?.description ?? '',
    priority: task?.priority ?? undefined,
    complexity: task?.complexity ?? undefined,
    startDate: task?.startDate ? new Date(task.startDate) : undefined,
    dueDate: task?.dueDate ? new Date(task.dueDate) : undefined,
    assignments: task?.assignments?.map((assignment) => ({
        user: assignment.user.id ?? '',
        role: assignment.role ?? '',
    })) ?? [],
    cost: task?.cost
        ? {
            budgetedCost: task.cost.budgetedCost ?? null,
            isEngaged: task.cost.isEngaged ?? false,
            actualCost: task.cost.actualCost ?? null,
            comments: task.cost.comments ?? null,
        }
        : {
            budgetedCost: null,
            isEngaged: false,
            actualCost: null,
            comments: null,
        },
});

// generate form types from zod validation schema
export type CreateTaskInput = z.infer<typeof taskFormSchema>;
