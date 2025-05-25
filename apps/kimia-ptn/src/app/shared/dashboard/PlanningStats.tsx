'use client';

import {useEffect, useState} from 'react';
import {Box, Flex, Text} from 'rizzui';
import cn from '@core/utils/class-names';
import WidgetCard from '@core/components/cards/widget-card';
import {Cell, Pie, PieChart, ResponsiveContainer} from 'recharts';
import {typesLabel} from "@shared/planning/select-options";


const COLORS = [
    '#0071BC', // Bleu vif (représentant le fond du drapeau)
    '#FFD700', // Jaune doré (représentant l'étoile et la bande)
    '#CE1126', // Rouge vif (représentant la diagonale du drapeau)
    '#00509E', // Bleu profond
    '#FFA500', // Orange doré
    '#D72638', // Rouge intense
    '#009FDA', // Bleu clair
    '#FFC72C', // Jaune éclatant
    '#C8102E', // Rouge sombre
    '#003087'  // Bleu royal
];

export default function PlanningStats({className, data = []}: { className?: string; data: any; }) {
    const [activeIndex, setActiveIndex] = useState(0);

    const onPieEnter = (_: unknown, index: number) => {
        setActiveIndex(index);
    };

    const [dataset, setDataset] = useState<any>([]);
    const [total, setTotal] = useState<any>(0)

    useEffect(() => {
        let totalInput = data?.find((value: any) => value?.key === "total");
        setTotal(totalInput?.value ?? 0);

        let newDataset = data?.filter((value: any) => value?.key !== "total")
            .map((value: any) => ({"name": typesLabel[value?.key], value: value?.value}))

        setDataset(newDataset);

    }, [data]);

    return (
        <WidgetCard
            title="Résumé du planning"
            className={cn('@container', className)}
            headerClassName="mb-6 lg:mb-0"
        >
            <Box className="relative mx-auto size-[290px] @sm:size-[340px]">
                <ResponsiveContainer
                    width="100%"
                    height="100%"
                    className="relative z-10"
                >
                    <PieChart>
                        <Pie
                            cx="50%"
                            cy="50%"
                            dataKey="value"
                            innerRadius="42%"
                            outerRadius="70%"
                            fill="#8884d8"
                            paddingAngle={4}
                            data={dataset}
                            onMouseEnter={onPieEnter}
                            activeIndex={activeIndex}
                            cornerRadius={6}
                            label
                        >
                            {dataset.map((_: any, index: number) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                    stroke={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                <Box
                    className="absolute inset-24 flex flex-col items-center justify-center rounded-full bg-white shadow-[0px_4px_20px_0px_#00000029] @sm:inset-28 dark:bg-gray-200">
                    <Text className="text-center text-gray-500">Planning</Text>
                    <Text className="text-xl font-semibold dark:text-white">
                        {total}
                    </Text>
                </Box>
            </Box>

            <Flex justify="center" className="flex-wrap @lg:gap-8">
                {dataset.map((item: any, index: number) => (
                    <Box key={item.name}>
                        <Flex align="center" gap="1">
                            <span
                                className="me-2 h-2.5 w-3.5 flex-shrink-0"
                                style={{backgroundColor: COLORS[index]}}
                            />
                            <Text as="span" className="whitespace-nowrap">
                                {item.name}
                            </Text>
                        </Flex>
                        <Text as="p" className="ms-[26px] font-medium">
                            {item?.value}
                        </Text>
                    </Box>
                ))}
            </Flex>
        </WidgetCard>
    );
}
