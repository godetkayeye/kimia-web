'use client';

import WidgetCard from '@core/components/cards/widget-card';
import {CustomTooltip} from '@core/components/charts/custom-tooltip';
import {Bar, CartesianGrid, ComposedChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis,} from 'recharts';

import SimpleBar from '@core/ui/simplebar';
import {Text, Title} from 'rizzui';
import cn from '@core/utils/class-names';
import {useTheme} from 'next-themes';
import {formatNumber} from '@core/utils/format-number';
import {useEffect, useState} from "react";

interface ColorMap {
    dark: string;
    light: string;

    [key: string]: string;
}

const COLORS: ColorMap[] = [
    {dark: '#007FFF', light: '#007FFF'}, // Bleu clair (symbolise la paix)
    {dark: '#ff6700', light: '#ff6700'}, // Rouge (symbolise le sang des martyrs)
    {dark: '#FFD700', light: '#FFD700'}, // Jaune (symbolise la richesse et l'espoir)
];

const viewOptions = [
    {
        value: 'tab',
        label: 'Tableau',
    },
    {
        value: 'column',
        label: 'Colonnes',
    },
];

export default function GoalView(
    {
        className,
        goal
    }: {
        className?: string;
        goal: any
    }
) {
    const {theme} = useTheme();
    const [data, setData] = useState<any>([])

    function handleChange(viewType: string) {
        console.log('viewType', viewType);
    }

    useEffect(() => {
        let newData = goal?.tasks?.map((value: any) => ({
            label: value?.label,
            done: parseFloat(value?.dataset[0] ?? "0"),
            doing: parseFloat(value?.dataset[1] ?? "0"),
            todo: parseFloat(value?.dataset[2] ?? "0"),
        }))

        setData(newData)
    }, [goal]);

    return (
        <WidgetCard
            title={goal?.label || ''}
            titleClassName="font-bold"
            headerClassName="items-center"
            className={cn('min-h-[20rem] @container', className)}
            action={
                <div className="flex items-center gap-5">
                    <CustomLegend className="hidden @[28rem]:mt-0 @[28rem]:inline-flex"/>
                </div>
            }
        >
            <div className="mb-4 mt-1 flex items-center gap-2">
                <Text className="text-xs">
                    {goal?.description}
                </Text>

            </div>

            <SimpleBar className="-mb-3 pb-3">
                <div className="h-[18rem] w-full pt-1">
                    <ResponsiveContainer width="100%" height="100%" minWidth={200}>
                        <ComposedChart
                            barGap={8}
                            data={data}
                            margin={{
                                left: -15,
                                top: 20,
                            }}
                            className="[&_.recharts-tooltip-cursor]:fill-opacity-20 dark:[&_.recharts-tooltip-cursor]:fill-opacity-10 [&_.recharts-cartesian-axis-tick-value]:fill-gray-500 rtl:[&_.recharts-cartesian-axis.yAxis]:-translate-x-12 [&_.recharts-xAxis.xAxis]:translate-y-2.5 [&_path.recharts-rectangle]:!stroke-none"
                        >
                            <CartesianGrid
                                vertical={false}
                                strokeOpacity={0.435}
                                strokeDasharray="8 10"
                            />
                            <XAxis dataKey="label" axisLine={false} tickLine={false}/>
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tickFormatter={(label) => label}
                            />
                            <Tooltip content={<CustomTooltip/>} cursor={false}/>
                            <Bar
                                dataKey="done"
                                {...(theme && {
                                    fill: COLORS[0][theme],
                                    stroke: COLORS[0][theme],
                                })}
                                name={"Réalisé"}
                                label={"Réalisé"}
                                barSize={40}
                                radius={10}
                            >
                                <LabelList dataKey="done" content={<CustomizedLabel/>}/>
                            </Bar>

                            <Bar
                                dataKey="doing"
                                {...(theme && {
                                    fill: COLORS[1][theme],
                                    stroke: COLORS[1][theme],
                                })}
                                label={"En cours"}
                                barSize={40}
                                radius={10}
                            >
                                <LabelList dataKey="doing" content={<CustomizedLabel/>}/>
                            </Bar>

                            <Bar
                                dataKey="todo"
                                {...(theme && {
                                    fill: COLORS[2][theme],
                                    stroke: COLORS[2][theme],
                                })}
                                label={"Objectif"}
                                barSize={40}
                                radius={10}
                            >
                                <LabelList dataKey="todo" content={<CustomizedLabel/>}/>
                            </Bar>

                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </SimpleBar>
        </WidgetCard>
    );
}

function CustomizedLabel(props: any) {
    const {x, y, width, height, value} = props;
    const radius = 8;

    return (
        <g>
            <rect
                x={x + 3}
                y={y + 3}
                width={width - 6}
                height={20}
                rx={radius}
                fill="#ffffff"
            />
            <text
                x={x + width / 2}
                y={y + 14}
                fill="currentColor"
                className="text-xs font-medium text-gray-800 dark:text-gray-200"
                textAnchor="middle"
                dominantBaseline="middle"
            >
                {formatNumber(value)}
            </text>
        </g>
    );
}

function CustomLegend({className}: { className?: string }) {
    const {theme} = useTheme();

    return (
        <div
            className={cn(
                'mt-2 flex flex-wrap items-start gap-3 lg:gap-5',
                className
            )}
        >
            <div className="flex items-center gap-1.5">
                <span
                    className="-mt-0.5 h-3 w-3 rounded-full"
                    {...(theme && {
                        style: {
                            backgroundColor: COLORS[0][theme]
                        },
                    })}
                />
                <span>Réalisé</span>
            </div>
            <div className="flex items-center gap-1.5">
                <span
                    className="-mt-0.5 h-3 w-3 rounded-full"
                    {...(theme && {
                        style: {
                            backgroundColor: COLORS[1][theme],
                        },
                    })}
                />
                <span>En cours</span>
            </div>
            <div className="flex items-center gap-1.5">
                <span
                    className="-mt-0.5 h-3 w-3 rounded-full"
                    {...(theme && {
                        style: {
                            backgroundColor: COLORS[2][theme],
                        },
                    })}
                />
                <span>Objectif</span>
            </div>
        </div>
    );
}