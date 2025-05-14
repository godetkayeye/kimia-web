'use client';

import DateCell from '@core/ui/date-cell';
import SimpleBar from 'simplebar-react';
import {useGetDocumentAssignmentsQuery} from "@/services/documentQuery.ts";
import {PiCalendarBlank} from 'react-icons/pi';
import React from "react";

export default function AssignmentDocument({id}: { id: string }) {
    const {data = [], isLoading, error} = useGetDocumentAssignmentsQuery({id});
    return (
        <div className="relative mt-7 h-full">
            <SimpleBar className="relative -my-2 h-full w-full max-h-[calc(100vh-450px)] pb-5">
                <div className="relative space-y-5">
                    {data.map((item: any, idx: any) => (
                        <div
                            className="relative z-10 mt-0.5 flex w-full bg-gray-0 dark:bg-gray-50 items-center @md:px-5 px-4 py-4 border rounded-lg shadow hover:shadow-md transition-shadow @md:gap-5 gap-4"
                            key={idx}>
                            <div className="block">
                                <div className="text-gray-900">
                                    <span className="inline-block font-bold px-2 rounded">
                                        {item?.user?.displayName}
                                    </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
                                    <PiCalendarBlank className="shrink-0 text-base text-gray-400"/>
                                    <DateCell
                                        //@ts-ignore
                                        date={item?.createdAt}
                                        dateClassName="font-normal text-gray-500"
                                        className="flex gap-2"
                                        timeClassName="text-sm"
                                        dateFormat="DD/MM/YYYY à HH:mm"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </SimpleBar>
        </div>
    );
}
