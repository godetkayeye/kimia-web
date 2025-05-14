'use client';

import {useEffect, useState} from 'react';
import {Box, Text} from 'rizzui';
import cn from '@core/utils/class-names';
import WidgetCard from '@core/components/cards/widget-card';
import {Cell, Pie, PieChart, ResponsiveContainer} from 'recharts';
import {statusWithColors} from "@shared//document/select-options.ts";

type OverAllProgressDataDataType = {
    name: string;
    color: string;
    percentage: number;
    count: number;
};

export default function DocumentStats({className, data = []}: {
    data: any;
    className?: string
}) {
    const [dataset, setDataset] = useState<OverAllProgressDataDataType[]>([]);
    const [total, setTotal] = useState<any>(0)

    useEffect(() => {
        let totalInput = data?.find((value: any) => value?.key === "total");
        setTotal(totalInput?.value ?? 0);

        let newDataset = data?.filter((value: any) => value?.key !== "total")
            .map((value: any) => {
                return (
                    {
                        name: statusWithColors[value?.key].label,
                        percentage: value?.value ?? 0,
                        color: statusWithColors[value?.key]?.color ?? "",
                        count: value?.value ?? 0
                    }
                )
            })

        setDataset(newDataset);
    }, [data]);


    return (
        <WidgetCard
            title="Résumé des documents"
            headerClassName="items-center"
            className={cn('@container dark:bg-gray-100/50', className)}
        >
            <Box className="relative h-60 w-full translate-y-6 @sm:h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart
                        margin={{
                            top: 40,
                            right: 10,
                        }}
                        className="relative focus:[&_.recharts-sector]:outline-none"
                    >
                        <Pie
                            label
                            data={dataset}
                            endAngle={-10}
                            stroke="none"
                            startAngle={190}
                            paddingAngle={1}
                            cornerRadius={12}
                            dataKey="percentage"
                            innerRadius={'85%'}
                            outerRadius={'100%'}
                        >
                            {dataset.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color}/>
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                <Box className="absolute bottom-20 start-1/2 -translate-x-1/2 text-center @sm:bottom-28">
                    <Text className="text-2xl font-bold text-gray-800 @lg:text-4xl">
                        {total}
                    </Text>
                    <Text className="font-medium">Documents</Text>
                </Box>
            </Box>

            <Box
                className="grid grid-cols-2 gap-8 text-center @sm:flex @sm:flex-wrap @sm:justify-center @sm:text-start">
                {dataset.map((item) => (
                    <Box key={item.name}>
                        <Text
                            className="block text-xl font-bold @xl:text-2xl"
                            style={{color: item.color}}
                        >
                            {item.count}
                        </Text>
                        <Text className="whitespace-nowrap">{item.name}</Text>
                    </Box>
                ))}
            </Box>
        </WidgetCard>
    );
}
