'use client';

import cn from '@core/utils/class-names';
import {toCurrency} from '@core/utils/to-currency';
import ShipWithContainer from '@core/components/icons/ship-with-container';
import ShippingBox from '@core/components/icons/shipping-box';
import CargoPallet from '@core/components/icons/cargo-pallet';
import MoneyInHand from '@core/components/icons/money-in-hand';
import SimpleBar from '@core/ui/simplebar';
import SalesIcon from "@core/components/icons/sales.tsx";

type StatType = {
    id: number;
    count: number | string;
    icon: React.ReactNode;
    label: string;
};

const data = [
    {
        id: 1,
        count: 0,
        icon: <ShipWithContainer/>,
        label: 'Total matériaux',
    },
    {
        id: 2,
        count: 0,
        icon: <CargoPallet/>,
        label: "Demande d'appro.",
    },
    {
        id: 3,
        count: 0,
        icon: <ShippingBox/>,
        label: 'Appro. approuvé',
    },
    {
        id: 4,
        count: toCurrency(0),
        icon: <SalesIcon/>,
        label: 'Dépenses réalisées',
    }
];

interface IndexProps {
    className?: string;
}

export default function MaterialStats({className}: IndexProps) {
    return (
        <SimpleBar>
            <div className="grid grid-flow-col gap-4">
                {data.map((item) => (
                    <MaterialStat key={item.id} {...item} />
                ))}
            </div>
        </SimpleBar>
    );
}

export function MaterialStat({count, icon, label}: StatType) {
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
