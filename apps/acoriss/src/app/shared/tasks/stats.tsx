'use client';

import {Button} from 'rizzui';
import cn from '@core/utils/class-names';
import {useScrollableSlider} from '@core/hooks/use-scrollable-slider';
import {IconType} from 'react-icons/lib';
import {
    PiArrowDownRight,
    PiArrowUpRight,
    PiCalendarCheck, PiCalendarSlash,
    PiCaretLeftBold,
    PiCaretRightBold,
    PiCheckCircle,
    PiClock,
    PiPhoneSlash,
} from 'react-icons/pi';
import {useGetTaskSummaryQuery} from "@/services/taskQuery.ts";
import {useEffect, useState} from "react";

type TaskStatsType = {
    className?: string;
};

export type StatType = {
    icon: IconType;
    title: string;
    count: number;
    percentage: number;
    iconWrapperFill?: string;
    className?: string;
};

export type StatCardProps = {
    className?: string;
    transaction: StatType;
};

function StatCard({className, transaction}: StatCardProps) {
    const {icon, title, count, percentage, iconWrapperFill} = transaction;
    const Icon = icon;
    const isGeneralZero = percentage === 0;
    return (
        <div
            className={cn('w-full rounded-[14px] border border-gray-300 p-6 @container', className)}
        >
            <div className="flex items-center gap-5">
                <span
                    style={{backgroundColor: iconWrapperFill}}
                    className={cn('flex rounded-[14px] p-2.5 text-gray-0 dark:text-gray-900')}
                >
                  <Icon className="h-auto w-[30px]"/>
                </span>
                <div className="space-y-1">
                    <p className="font-medium text-gray-500">{title}</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-gray-700 2xl:text-[20px] 3xl:text-3xl">
                        {count}
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-1.5 mt-5">
                <div
                    className={cn('flex items-center gap-1', !isGeneralZero ? (percentage > 0 ? 'text-green-dark' : 'text-red-dark') : 'text-gray-500')}
                >
                    {!isGeneralZero && (
                        <span
                            className={cn(
                                'flex rounded-full px-2.5 py-1.5',
                                percentage > 0
                                    ? 'bg-green-lighter/70 dark:bg-green-dark/30'
                                    : 'bg-red-lighter/70 dark:bg-red-dark/30'
                            )}
                        >
                            {percentage > 0 ? (
                                <PiArrowUpRight className="h-auto w-4"/>
                            ) : (
                                <PiArrowDownRight className="h-auto w-4"/>
                            )}
                        </span>
                    )}
                    <span className="font-semibold leading-none">
                        {isGeneralZero ? '' : (percentage > 0 ? '+' : '-')}{percentage.toFixed(1)}%
                    </span>
                </div>
                <span className="truncate leading-none text-gray-500">
                    cette semaine
                </span>
            </div>
        </div>
    );
}

export function StatGrid() {
    const {data = {}, isLoading, error} = useGetTaskSummaryQuery();
    const [summary, setSummary] = useState<StatType[]>([
        {
            title: 'Total de tâches',
            count: 0,
            percentage: 0,
            icon: PiCalendarCheck,
            iconWrapperFill: '#F5A623',
        },
        {
            title: 'Terminée',
            count: 0,
            percentage: 0,
            icon: PiCheckCircle,
            iconWrapperFill: '#11843C',
        },
        {
            title: 'En cours',
            count: 0,
            percentage: 0,
            icon: PiClock,
            iconWrapperFill: '#8A63D2',
        },
        {
            title: 'Tâches annulée',
            count: 0,
            percentage: 0,
            icon: PiCalendarSlash,
            iconWrapperFill: '#C50000',
        },
    ]);

    useEffect(() => {
        if (!isLoading)
            setSummary([
                {
                    title: 'Total de tâches',
                    count: data?.tasks ?? 0,
                    percentage: 5,
                    icon: PiCalendarCheck,
                    iconWrapperFill: '#F5A623',
                },
                {
                    title: 'Terminée',
                    count: data?.completed ?? 0,
                    percentage: 0,
                    icon: PiCheckCircle,
                    iconWrapperFill: '#11843C',
                },
                {
                    title: 'En cours',
                    count: data?.inProgress ?? 0,
                    percentage: 0,
                    icon: PiClock,
                    iconWrapperFill: '#8A63D2',
                },
                {
                    title: 'Tâches annulée',
                    count: data?.cancelled ?? 0,
                    percentage: 0,
                    icon: PiCalendarSlash,
                    iconWrapperFill: '#C50000',
                },
            ]);
    }, [data, isLoading]);

    return (
        <>
            {summary.map((stat: StatType, index: number) => {
                return (
                    <StatCard
                        key={'stat-card-' + index}
                        transaction={stat}
                        className="min-w-[300px]"
                    />
                );
            })}
        </>
    );
}

export default function TaskListStats({className}: TaskStatsType) {
    const {
        sliderEl,
        sliderPrevBtn,
        sliderNextBtn,
        scrollToTheRight,
        scrollToTheLeft,
    } = useScrollableSlider();

    return (
        <div
            className={cn(
                'relative flex w-auto items-center overflow-hidden',
                className
            )}
        >
            <Button
                title="Prev"
                variant="text"
                ref={sliderPrevBtn}
                onClick={() => scrollToTheLeft()}
                className="!absolute -left-1 top-0 z-10 !h-full w-20 !justify-start rounded-none bg-gradient-to-r from-gray-0 via-gray-0/70 to-transparent px-0 ps-1 text-gray-500 hover:text-gray-900 dark:from-gray-50 dark:via-gray-50/70 3xl:hidden"
            >
                <PiCaretLeftBold className="h-5 w-5"/>
            </Button>
            <div className="w-full overflow-hidden">
                <div
                    ref={sliderEl}
                    className="custom-scrollbar-x grid grid-flow-col gap-5 overflow-x-auto scroll-smooth 2xl:gap-6"
                >
                    <StatGrid/>
                </div>
            </div>
            <Button
                title="Next"
                variant="text"
                ref={sliderNextBtn}
                onClick={() => scrollToTheRight()}
                className="dark: !absolute -right-2 top-0 z-10 !h-full w-20 !justify-end rounded-none bg-gradient-to-l from-gray-0 via-gray-0/70 to-transparent px-0 pe-2 text-gray-500 hover:text-gray-900 dark:from-gray-50 dark:via-gray-50/70 3xl:hidden"
            >
                <PiCaretRightBold className="h-5 w-5"/>
            </Button>
        </div>
    );
}
