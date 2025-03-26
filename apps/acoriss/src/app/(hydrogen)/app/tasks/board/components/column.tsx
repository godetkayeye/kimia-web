import React from "react";
import Card from "./card";
import {Column as ColumnType, Task} from "@/types";
import {Droppable} from "react-beautiful-dnd";

interface ColumnProps {
    column: ColumnType;
}

const Column: React.FC<ColumnProps> = ({column}: { column: { id: string, title: string, tasks: Task[] } }) => {
    return (
        <Droppable droppableId={column.id}>
            {(provided) => (
                <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className="bg-gray-50 dark:bg-gray-100 p-4 rounded-lg w-80"
                >
                    <h2 className="font-normal uppercase text-xs mb-4">{column.title}</h2>
                    {column.tasks.map((task, index) => (
                        <Card key={index} task={task} index={index}/>
                    ))}
                    {provided.placeholder}
                </div>
            )}
        </Droppable>
    );
};

export default Column;
