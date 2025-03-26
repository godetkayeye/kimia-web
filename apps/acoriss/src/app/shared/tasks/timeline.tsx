'use client';

import {Avatar, Box, Flex, Text, Tooltip} from 'rizzui';
import {
    activeTaskMonths,
    activeTasksData,
} from '@/data/project-dashboard';
import SimpleBar from 'simplebar-react';

export default function Timeline({className}: { className?: string; }) {
    function handleChange(viewType: string) {}

    return (
        <SimpleBar className="-mb-3 mt-6 pb-3">
            <Box className="min-w-[900px] space-y-2">
                <Box className="grid grid-cols-[220px_1fr] rounded-md gap-1 p-4 bg-gray-200 text-center items-center">
                    <Box/>
                    <Box className="grid grid-cols-12 gap-1 text-center">
                        {activeTaskMonths.map((month, index) => (
                            <Text key={index} className="text-gray-500">{month}</Text>
                        ))}
                    </Box>
                </Box>
                {activeTasksData.map((task, index) => (
                    <Box
                        key={index}
                        className="group grid grid-cols-[220px_1fr] rounded-md bg-gray-200 gap-2 text-center items-center"
                    >
                        <Box className="bg-gray-100 p-2 group-hover:bg-gray-200 rounded-l-md h-[40px]">
                            <Text className="text-gray-500">{task.title}</Text>
                        </Box>
                        <Box
                            className="grid grid-cols-12 gap-1 rounded-md h-[30px]">
                            <Tooltip
                                placement="top"
                                className="p-0"
                                arrowClassName="fill-gray-0 dark:fill-gray-200"
                                content={<TooltipContent/>}
                            >
                                <Flex
                                    align="center"
                                    justify="center"
                                    className="h-full gap-0 rounded-md bg-primary"
                                    style={{
                                        gridColumnStart: task.start,
                                        gridColumnEnd: task.end,
                                    }}
                                />
                            </Tooltip>
                        </Box>
                    </Box>
                ))}
            </Box>
        </SimpleBar>
    );
}

function TooltipContent() {
    return (
        <Box className="rounded-md bg-gray-0 px-4 py-3 text-start text-gray-700 dark:bg-gray-200">
            <Flex align="center" gap="3" className="mb-3">
                <Avatar
                    size="sm"
                    name="John Doe"
                    className="ring-2 ring-blue ring-offset-2"
                    src="https://randomuser.me/api/portraits/women/40.jpg"
                />
                <Box>
                    <Text className="text-base font-semibold">Fred Chaparro</Text>
                    <Text className="text-sm">@fredchaparro</Text>
                </Box>
            </Flex>
            <Box className="max-w-[240px] text-sm">
                <Text>Data Analyst, love to work with isomorphic 🎉 </Text>
                <Box className="mt-3 inline-flex gap-3">
                    <Text>
                        <Text as="span" className="font-medium">
                            80%
                        </Text>{' '}
                        Done
                    </Text>
                    <Text>
                        <Text as="span" className="font-medium">
                            20%
                        </Text>{' '}
                        In Progress
                    </Text>
                </Box>
            </Box>
        </Box>
    );
}
