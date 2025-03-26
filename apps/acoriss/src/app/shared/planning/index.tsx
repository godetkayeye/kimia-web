'use client';

import React, {useCallback, useEffect, useMemo, useState} from 'react';
import type {CalendarPlanning} from '@/types';
import dayjs from 'dayjs';
import cn from '@core/utils/class-names.ts';
import {Calendar, dayjsLocalizer} from 'react-big-calendar';
import {useColorPresetName} from '@/layouts/settings/use-theme-color.ts';
import {useModal} from '@shared//modal-views/use-modal.ts';
import DetailsPlannings from "@shared//planning/details-planning.tsx";
import PlanningForm from '@shared//planning/planning-form.tsx';
import {useGetPlanningsQuery} from "@/services/planningQuery.ts";

const localizer = dayjsLocalizer(dayjs);

const calendarToolbarClassName =
    '[&_.rbc-toolbar_.rbc-toolbar-label]:whitespace-nowrap [&_.rbc-toolbar_.rbc-toolbar-label]:my-2 [&_.rbc-toolbar]:flex [&_.rbc-toolbar]:flex-col [&_.rbc-toolbar]:items-center @[56rem]:[&_.rbc-toolbar]:flex-row [&_.rbc-btn-group_button:hover]:bg-gray-300 [&_.rbc-btn-group_button]:duration-200 [&_.rbc-btn-group_button.rbc-active:hover]:bg-gray-600 dark:[&_.rbc-btn-group_button.rbc-active:hover]:bg-gray-300 [&_.rbc-btn-group_button.rbc-active:hover]:text-gray-50 dark:[&_.rbc-btn-group_button.rbc-active:hover]:text-gray-900 [@media(max-width:375px)]:[&_.rbc-btn-group:last-child_button]:!px-2.5 [&_.rbc-toolbar_>_*:last-child_>_button:focus]:!bg-primary [&_.rbc-toolbar_>_*:last-child_>_button:focus]:!text-gray-0 dark:[&_.rbc-toolbar_>_*:last-child_>_button:focus]:!text-gray-900 [&_.rbc-toolbar_>_*:last-child_>_button:hover]:!text-gray-900 dark:[&_.rbc-toolbar_>_*:last-child_>_button:hover]:!bg-gray-300 [&_.rbc-toolbar_>_*:last-child_>_button:hover]:!bg-gray-300 [&_.rbc-toolbar_>_*:last-child_>_button.rbc-active:hover]:!bg-primary-dark [&_.rbc-toolbar_>_*:last-child_>_button.rbc-active:hover]:!text-gray-0 dark:[&_.rbc-toolbar_>_*:last-child_>_button.rbc-active:hover]:!text-gray-900';

const rtcEventClassName =
    '[&_.rbc-event]:!text-gray-0 dark:[&_.rbc-event]:!text-gray-0 dark:[&_.rbc-toolbar_>_*:last-child_>_button.rbc-active:hover]:!text-gray-0 dark:[&_.rbc-toolbar_>_*:last-child_>_button.rbc-active:focus]:!text-gray-0';

export default function PlanningCalendarView({type}: { type: string }) {
    const {data = [], isLoading: isLoadingData} = useGetPlanningsQuery({filters: {"type[]": type}})
    const [plannings, setPlannings] = useState([])
    const [isLoading, setLoading] = useState(false)
    const {colorPresetName} = useColorPresetName();
    const {openModal} = useModal();

    const handleSelectSlot = useCallback(
        ({start, end}: { start: Date; end: Date }) => {
            openModal({
                view: <PlanningForm startDate={start} endDate={end} type={type}/>,
                customSize: '650px',
            })
        },
        [openModal]
    );

    const handleSelectPlanning = useCallback(
        (planning: CalendarPlanning) => {
            openModal({
                view: <DetailsPlannings planning={planning} type={type}/>,
                customSize: '500px',
            })
        },
        [openModal]
    );

    const {views, scrollToTime, formats} = useMemo(
        () => ({
            views: {
                month: true,
                week: true,
                day: true,
                agenda: true,
            },
            scrollToTime: new Date(2024, 12, 17, 6),
            formats: {
                dateFormat: 'D',
                weekdayFormat: (date: Date, culture: any, localizer: any) =>
                    localizer.format(date, 'ddd', culture),
                dayFormat: (date: Date, culture: any, localizer: any) =>
                    localizer.format(date, 'ddd M/D', culture),
                timeGutterFormat: (date: Date, culture: any, localizer: any) =>
                    localizer.format(date, 'hh A', culture),
            },
        }),
        []
    );

    useEffect(() => {
        const planning = data.map((item: CalendarPlanning) => ({
            ...item,
            startDate: new Date(item.startDate),
            endDate: new Date(item.endDate),
        }))

        setPlannings(planning)
    }, [data, isLoading]);

    return (
        <div className="@container">
            <Calendar
                localizer={localizer}
                events={plannings}
                views={views}
                formats={formats}
                startAccessor="startDate"
                endAccessor="endDate"
                dayLayoutAlgorithm="no-overlap"
                onSelectEvent={handleSelectPlanning}
                onSelectSlot={handleSelectSlot}
                selectable
                scrollToTime={scrollToTime}
                className={cn(
                    'h-[650px] md:h-[1000px]',
                    calendarToolbarClassName,
                    colorPresetName === 'black' && rtcEventClassName
                )}
            />
        </div>
    );
}
