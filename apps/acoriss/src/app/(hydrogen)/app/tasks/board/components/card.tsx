import React from "react";
import { Task } from "@/types";
import { Draggable } from "react-beautiful-dnd";
import { PiCalendarDotDuotone } from "react-icons/pi";
import { Avatar } from "rizzui";
import { MoreActions } from "@core/components/table-utils/more-actions.tsx";

interface CardProps {
    task: Task;
    index: number;
}

const colors = {
    L: 'bg-blue-500',
    M: 'bg-yellow-500',
    H: 'bg-red-500',
    U: 'bg-purple-500',
};

const priorities = {
    L: 'Basse priorité',
    M: 'Priorité moyenne',
    H: 'Haute priorité',
    U: 'Urgente',
};

const Card: React.FC<CardProps> = ({ task, index }) => {
    return (
        <Draggable draggableId={`${index}`} index={index}>
            {(provided) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className="bg-gray-100 dark:bg-gray-200 p-4 rounded-lg shadow mb-4 space-y-3"
                >
                    <div className="flex items-center justify-between space-x-4">
                        <h3 className="font-medium text-sm text-black">{task?.name}</h3>
                        <div className="hidden hover:flex">
                            <MoreActions />
                        </div>
                    </div>
                    <div className="flex flex-row justify-start gap-x-2">
                        {task?.priority && (
                            <p
                                className={`w-24 text-center text-xs font-semibold ${colors[task.priority]} text-white p-1 rounded-md`}
                            >
                                {priorities[task.priority]}
                            </p>
                        )}
                        {task?.dueDate && (
                            <div
                                className="flex flex-row justify-between items-center space-x-1 bg-green-600 text-green-100 p-1 rounded-md"
                            >
                                <PiCalendarDotDuotone />
                                <p className="text-xs font-bold">
                                    {new Date(task?.dueDate).getDate()} NOV
                                </p>
                            </div>
                        )}
                    </div>
                    <div className="flex flex-row justify-between">
                        <div></div>
                        <div className="flex flex-row justify-between gap-x-2">
                            {task.assignments.map((assignment, index) => (
                                <figure
                                    key={index}
                                    className="relative z-10 -ml-1.5 rounded-full"
                                >
                                    <Avatar
                                        name={assignment.user.fullName}
                                        className="rounded-full"
                                        size="sm"
                                    />
                                </figure>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </Draggable>
    );
};

export default Card;