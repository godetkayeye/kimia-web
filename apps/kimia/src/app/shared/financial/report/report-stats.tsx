'use client';

import cn from '@core/utils/class-names';
import {toCurrency} from '@core/utils/to-currency';
import SimpleBar from '@core/ui/simplebar';
import MoneyInHand from '@core/components/icons/money-in-hand';
import InvoiceIcon from "@core/components/icons/invoice.tsx";
import FinancialStatisticsIcon from "@core/components/icons/financial-statistics.tsx";
import ExpenseIcon from "@core/components/icons/expenses.tsx";
import CrmDashTwoIcon from "@core/components/icons/crm-icon-two.tsx";
import InvoicePrint from "@core/components/icons/invoice-print.tsx";
import TransactionIcon from "@core/components/icons/transactions.tsx";
import RevenueUpIcon from "@core/components/icons/revenue-up.tsx";

type StatType = {
    id: number;
    count: number | string;
    icon: React.ReactNode;
    label: string;
};

const data = [
    {
        id: 1,
        count: toCurrency(0),
        icon: <FinancialStatisticsIcon />,
        label: 'Budget total du projet',
    },
    {
        id: 2,
        count: toCurrency(0),
        icon: <RevenueUpIcon />,
        label: 'Dépenses prévues',
    },
    {
        id: 3,
        count: toCurrency(0),
        icon: <TransactionIcon />,
        label: 'Dépenses réalisées',
    },
    /*{
        id: 4,
        count: toCurrency(0),
        icon: <MoneyInHand />,
        label: 'Coût(s) engagé(s)',
    },*/
    {
        id: 5,
        count: toCurrency(0),
        icon: <CrmDashTwoIcon />,
        label: 'Économies réalisées',
    },
    {
        id: 6,
        count: toCurrency(0),
        icon: <ExpenseIcon />,
        label: 'Dépassement de budget',
    },
    {
        id: 7,
        count: toCurrency(0),
        icon: <InvoicePrint />,
        label: 'Factures en attente',
    },
    {
        id: 8,
        count: toCurrency(0),
        icon: <InvoiceIcon />,
        label: 'Factures payées',
    },
];


interface IndexProps {
    className?: string;
}

export default function ReportStats({className}: IndexProps) {
    return (
        <SimpleBar>
            <div className="grid grid-flow-col gap-4">
                {data.map((item) => (
                    <ReportStat key={item.id} {...item} />
                ))}
            </div>
        </SimpleBar>
    );
}

export function ReportStat({count, icon, label}: StatType) {
    return (
        <div
            className={cn('grid w-80 grid-cols-[56px_1fr] items-start gap-4 rounded-lg border border-gray-300 px-6 py-6 3xl:w-auto')}>
            <figure className="relative flex items-center justify-center rounded-full [&>svg]:h-12 [&>svg]:w-12">
                {icon}
            </figure>
            <div>
                <p className="text-2xl font-bold text-gray-900">{count}</p>
                <p className="mt-0.5 text-sm text-gray-500">{label}</p>
            </div>
        </div>
    );
}
