import React from "react";
import Column from "./column";
import {Column as ColumnType} from "@/types";
import {DragDropContext, DropResult} from "react-beautiful-dnd";

interface BoardProps {
    columns: ColumnType[];
    setColumns: React.Dispatch<React.SetStateAction<ColumnType[]>>;
}

const Board: React.FC<BoardProps> = ({columns, setColumns}: any) => {
    const onDragEnd = (result: DropResult) => {
        const {source, destination} = result

        if (!destination)
            return

        const sourceColumnIndex = columns.findIndex(col => col.id === source.droppableId)
        const destColumnIndex = columns.findIndex(col => col.id === destination.droppableId)
        const sourceColumn = columns[sourceColumnIndex]
        const destColumn = columns[destColumnIndex]

        const sourceTasks = Array.from(sourceColumn.tasks)
        const destTasks = Array.from(destColumn.tasks)

        const [movedTask] = sourceTasks.splice(source.index, 1)
        destTasks.splice(destination.index, 0, movedTask)

        const updatedColumns = [...columns]
        updatedColumns[sourceColumnIndex] = {...sourceColumn, tasks: sourceTasks}
        updatedColumns[destColumnIndex] = {...destColumn, tasks: destTasks}

        setColumns(updatedColumns)
    }

    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <div className="flex space-x-4">
                {columns.map((column: any, key) => (
                    <Column key={key} column={column}/>
                ))}
            </div>
        </DragDropContext>
    );
};

export default Board;
