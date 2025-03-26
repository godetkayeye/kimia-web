'use client';

import dayjs from 'dayjs';
import Calendar from 'react-calendar';
import {ActionIcon, Badge, Box, Flex, Title} from 'rizzui';
import {PiArrowRight, PiArrowLeft, PiDotsThreeVerticalBold} from 'react-icons/pi';
// @ts-ignore
import {LooseValue} from 'react-calendar/dist/esm/shared/types';
import cn from '@core/utils/class-names';
import SimpleBar from 'simplebar-react';
import {useGetTaskCalendarQuery} from '@/services/taskQuery';
import {useEffect, useState} from 'react';
import {TaskPriorities, TaskPriorityColors} from "@/types";

interface TaskData {
    dueDate: string;
    name: string;
    priority: 'L' | 'M' | 'H' | 'U';
    startDate: string;
    status: string;
}

interface ScheduledRowProps {
    data: TaskData;
}

const day = dayjs();

const statusColors = {
    C: 'info',
    P: 'warning',
    D: 'success',
    H: 'dark',
    X: 'danger',
}

export default function ProjectTaskList({className}: { className?: string }) {
    // @ts-ignore
    const {data = [], isLoading, error} = useGetTaskCalendarQuery();
    const [dates, setDates] = useState<Date[]>([]);
    const [tasks, setTasks] = useState<TaskData[]>([]);

    useEffect(() => {
        if (!isLoading && data) {
            setDates(data.map((item: { date: string }) => new Date(item.date)));
            setTasks(data.flatMap((item: { tasks: TaskData[] }) => item.tasks));
        }
    }, [data, isLoading]);

    const tileContent = ({date, view}: { date: Date; view: string }) => {
        if (view === 'month') {
            const isTaskDate = dates.some((d) => d.toDateString() === date.toDateString());
            if (isTaskDate) {
                return <span
                    className="absolute bottom-2 start-1/2 h-1 w-6 -translate-x-1/2 rounded-md bg-primary rtl:translate-x-1/2"/>
            }
        }
        return null;
    };

    return (
        <Box className={cn('@container', className)}>
            <Box className="h-full rounded-lg border border-muted @4xl:grid @4xl:grid-cols-2">
                <Box className="border-r border-muted pt-5">
                    <Title
                        as="h3"
                        className="px-5 pb-4 font-inter text-base font-semibold text-gray-800 sm:text-lg lg:px-7"
                    >
                        Calendrier
                    </Title>
                    <Calendar
                        prev2Label={false}
                        next2Label={false}
                        tileContent={tileContent}
                        value={dates as LooseValue}
                        className="job-schedule-calendar"
                        minDate={day.subtract(1, 'year').toDate()}
                        nextLabel={<PiArrowRight className="size-4"/>}
                        prevLabel={<PiArrowLeft className="size-4"/>}
                    />
                </Box>

                {tasks.length > 0 && (
                    <Box className="p-5">
                        <Flex justify="between" align="center">
                            <Title as="h3" className="font-inter text-base font-semibold text-gray-800 sm:text-lg">
                                Tâches à venir
                            </Title>
                        </Flex>
                        <Box className="relative">
                            <SimpleBar className="-mx-0.5 my-5 -me-2 min-h-32 pe-2 @4xl:h-52">
                                <Box className="space-y-5 p-0.5 pb-8">
                                    {tasks.slice(0, 3).map((item, key) => (
                                        <ScheduledRow key={key} data={item}/>
                                    ))}
                                </Box>
                            </SimpleBar>
                            <Box
                                className="absolute -end-0 -start-1 bottom-0 h-6 w-[101%] bg-gradient-to-t from-gray-0 via-gray-50 to-transparent dark:from-gray-50 dark:via-gray-50"
                            />
                        </Box>
                    </Box>
                )}
            </Box>
        </Box>
    );
}

function ScheduledRow({data}: ScheduledRowProps) {
    const startDate = new Date(data.startDate);
    const dayOfWeek = startDate.toLocaleDateString('fr-FR', {weekday: 'short'}).toUpperCase();
    const dayOfMonth = startDate.getDate().toString().padStart(2, '0');

    return (
        <Flex align="center">
            <div
                className="w-14 shrink-0 space-y-0.5 rounded-xl px-2 py-1.5 text-center text-sm shadow dark:shadow-gray-300">
                <span
                    className="block font-medium uppercase text-red-dark">
                    {dayOfWeek}
                </span>

                <span className="block font-semibold leading-none text-gray-900">
                    {dayOfMonth}
                </span>
            </div>
            <div className="text-xs @md:text-sm">
                <span className="line-clamp-1 block font-semibold text-gray-900 dark:text-gray-700">
                    {data.name}
                </span>
                <span className="mt-0.5 flex items-center gap-1">
                    <Badge
                        renderAsDot
                        color={TaskPriorityColors[data.priority as keyof typeof TaskPriorityColors] as any}
                    />
                    <span>{TaskPriorities[data.priority]}</span>
                </span>
            </div>
            <ActionIcon className="ms-auto" size="sm" variant="outline" rounded="lg">
                <PiDotsThreeVerticalBold className="size-4"/>
            </ActionIcon>
        </Flex>
    );
}
