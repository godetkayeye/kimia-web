'use client';

import cn from '@core/utils/class-names.ts';
import MetricCard from '@core/components/cards/metric-card.tsx';
import {useState} from "react";
import {toCurrency} from "@core/utils/to-currency.ts";
import FinancialStatisticsIcon from "@core/components/icons/financial-statistics.tsx";
import RevenueUpIcon from "@core/components/icons/revenue-up.tsx";
import TransactionIcon from "@core/components/icons/transactions.tsx";
import ExpenseIcon from "@core/components/icons/expenses.tsx";

const cards = [
    {
        id: 1,
        icon: <FinancialStatisticsIcon className="h-full w-full"/>,
        title: 'Dépenses prévues',
        metric: toCurrency(0),
    },
    {
        id: 2,
        icon: <RevenueUpIcon className="h-full w-full"/>,
        title: 'Dépenses réalisées',
        metric: toCurrency(0),
    },
    {
        id: 3,
        icon: <TransactionIcon className="h-full w-full"/>,
        title: 'Dépenses restantes',
        metric: toCurrency(0),
    },
    {
        id: 3,
        icon: <ExpenseIcon className="h-full w-full"/>,
        title: 'Dépassement de budget',
        metric: toCurrency(0),
    },
];

export default function TaskOverviewStatCards({className}: { className?: string }) {
    const [summary, setSummary] = useState<any>(cards);

    return (
        <div
            className={cn('grid grid-cols-1 gap-5 3xl:gap-8 4xl:gap-9', className)}
        >
            {summary.map((stat: any) => (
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
