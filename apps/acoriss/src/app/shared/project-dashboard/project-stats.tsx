'use client';

import cn from '@core/utils/class-names';
import {PiArrowUpRightBold, PiArrowDownRightBold} from 'react-icons/pi';
import SimpleBar from 'simplebar-react';
import DropdownAction from '@core/components/charts/dropdown-action';
import {Box, Flex, Text, Title} from 'rizzui';
import {useState} from 'react';
import {formatNumber} from '@core/utils/format-number';
import {useGetProjectTaskStatisticsQuery} from '@/services/projectQuery';
import FinancialStatisticsIcon from '@core/components/icons/financial-statistics';
import CloudTaskIcon from '@core/components/icons/cloud-task';
import HourGlassIcon from '@core/components/icons/hour-glass';
import ExpenseIcon from '@core/components/icons/expenses';
import {IconType} from 'react-icons';
import {toCurrency} from "@core/utils/to-currency.ts";

type StatType = {
    icon: IconType;
    title: string;
    amount: number;
    weekly: number;
    general: number;
    iconWrapperFill?: string;
    className?: string;
};

export type StatCardProps = {
    className?: string,
    transaction: StatType,
};

export default function ProjectStats({className}: { className?: string }) {
    const [selectedPeriod, setSelectedPeriod] = useState('weekly');
    const {data = {}, isLoading, error} = useGetProjectTaskStatisticsQuery(selectedPeriod);

    const projectStatData: StatType[] = [
        {
            title: 'Budget du projet',
            amount: toCurrency(data?.budget ?? 0),
            general: data?.budgetGeneralChange ?? 0,
            weekly: data?.weeklyBudgetChange ?? 0,
            icon: FinancialStatisticsIcon,
        },
        {
            title: 'Nombre de tâches',
            amount: data?.taskCount ?? 0,
            general: data?.taskCountGeneralChange ?? 0,
            weekly: data?.weeklyTaskCountChange ?? 0,
            icon: CloudTaskIcon,
        },
        {
            title: 'Tâches en retard',
            amount: data?.overdueTaskCount ?? 0,
            general: data?.overdueTaskGeneralChange ?? 0,
            weekly: data?.weeklyOverdueTaskChange ?? 0,
            icon: HourGlassIcon,
        },
        {
            title: 'Dépassement de budget',
            amount: data?.budgetVariance ?? 0,
            general: data?.budgetVarianceGeneralChange ?? 0,
            weekly: data?.weeklyBudgetVarianceChange ?? 0,
            icon: ExpenseIcon,
        },
    ];

    const projectStatViewOptions = [
        {label: 'Derniers jours', value: 'last-day'},
        {label: '7 derniers jours', value: 'last-seven-days'},
        {label: '30 derniers jours', value: 'last-thirty-days'},
    ];

    return (
        <Box className={cn('@container', className)}>
            <Flex justify="between" align="center" className="mb-6">
                <Title as="h1" className="text-base font-semibold sm:text-lg xl:text-xl">
                    Tableau de bord
                </Title>
                <DropdownAction
                    variant="flat"
                    inPortal={false}
                    onChange={setSelectedPeriod}
                    className="rounded-md border"
                    options={projectStatViewOptions}
                />
            </Flex>
            <SimpleBar>
                <Flex className="sm:gap-6 3xl:gap-8">
                    {projectStatData.map((stat, index) => (
                        <StatCard key={`stat-card-${index}`} transaction={stat}/>
                    ))}
                </Flex>
            </SimpleBar>
        </Box>
    );
}

function StatCard({className, transaction}: StatCardProps) {
    const {icon: Icon, title, amount, weekly, general} = transaction;
    const isGeneralZero = general === 0;
    const isWeeklyZero = weekly === 0;

    return (
        <Box
            className={cn(
                'group inline-block w-full rounded-lg border border-muted p-6 first:bg-slate-900 dark:bg-gray-100/50',
                className
            )}
        >
            <Flex justify="between" gap="5" className="mb-4">
                <Box className="grow space-y-2">
                    <Text
                        className="text-[22px] font-bold text-gray-900 group-first:text-gray-0 dark:text-gray-700 dark:group-first:text-gray-700 2xl:text-[20px] 3xl:text-3xl">
                        {formatNumber(amount)}
                    </Text>
                    <Text
                        className="whitespace-nowrap font-medium text-gray-500 group-first:text-gray-0 dark:group-first:text-gray-500">
                        {title}
                    </Text>
                </Box>
                <span className="flex rounded-lg bg-slate-200 p-2.5 text-gray-900 shadow-sm dark:bg-gray-50">
                    <Icon className="size-7" strokeWidth={2}/>
                </span>
            </Flex>
            <Flex align="center" className="gap-1.5">
                <Flex
                    gap="1"
                    align="center"
                    className={cn(!isGeneralZero ? (general > 0 ? 'text-green' : 'text-red') : 'text-gray-500')}
                >
                    {!isGeneralZero && (
                        <span className="flex rounded-full">
                            {general > 0 ? (
                                <PiArrowUpRightBold className="h-auto w-4"/>
                            ) : (
                                <PiArrowDownRightBold className="h-auto w-4"/>
                            )}
                        </span>
                    )}
                    <span className="font-semibold leading-none">
                        {isGeneralZero ? '' : (general > 0 ? '+' : '')}{general.toFixed(2)}%
                    </span>
                </Flex>
                <Flex
                    className="whitespace-nowrap leading-none text-gray-500 group-first:text-gray-0 dark:group-first:text-gray-500">
                    &nbsp;{isWeeklyZero ? '' : (weekly > 0 ? '+' : '')}{weekly.toFixed(2)}% cette semaine
                </Flex>
            </Flex>
        </Box>
    );
}