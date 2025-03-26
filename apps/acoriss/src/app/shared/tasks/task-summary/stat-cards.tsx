'use client';

import cn from '@core/utils/class-names.ts';
import TicketIcon from '@core/components/icons/ticket.tsx';
import TagIcon from '@core/components/icons/tag.tsx';
import MetricCard from '@core/components/cards/metric-card.tsx';
import TagIcon2 from '@core/components/icons/tag-2.tsx';
import TagIcon3 from '@core/components/icons/tag-3.tsx';
import {useGetTaskSummaryQuery} from "@/services/taskQuery.ts";
import {useEffect, useState} from "react";

export default function TaskStatCards({className}: { className?: string }) {
    const {data = {}, isLoading, error} = useGetTaskSummaryQuery();
    const [summary, setSummary] = useState<any>([
        {
            id: 1,
            icon: <TicketIcon className="h-full w-full"/>,
            title: 'Nombre total de tâches',
            metric: '0',
        },
        {
            id: 2,
            icon: <TagIcon className="h-full w-full"/>,
            title: 'Tâches non assignées',
            metric: '0',
        },
        {
            id: 3,
            icon: <TagIcon2 className="h-full w-full"/>,
            title: 'Tâches en cours',
            metric: '0',
        },
        {
            id: 3,
            icon: <TagIcon3 className="h-full w-full"/>,
            title: 'Tâches terminées',
            metric: '0',
        },
    ]);

    useEffect(() => {
        if (!isLoading)
            setSummary([
                {
                    id: 1,
                    icon: <TicketIcon className="h-full w-full"/>,
                    title: 'Nombre total de tâches',
                    metric: data?.tasks ?? 0,
                },
                {
                    id: 2,
                    icon: <TagIcon className="h-full w-full"/>,
                    title: 'Tâches en attente',
                    metric: data?.onHold ?? 0,
                },
                {
                    id: 3,
                    icon: <TagIcon2 className="h-full w-full"/>,
                    title: 'Tâches en cours',
                    metric: data?.inProgress ?? 0,
                },
                {
                    id: 4,
                    icon: <TagIcon3 className="h-full w-full"/>,
                    title: 'Tâches terminées',
                    metric: data?.completed ?? 0,
                },
            ]);
    }, [data, isLoading]);

    return (
        <div
            className={cn('grid grid-cols-1 gap-5 3xl:gap-8 4xl:gap-9', className)}
        >
            {summary.map((stat) => (
                <MetricCard
                    key={stat.title + stat.id}
                    title={stat.title}
                    metric={stat.metric}
                    icon={stat.icon}
                    iconClassName="bg-transparent w-11 h-11"
                />
            ))}
        </div>
    );
}
