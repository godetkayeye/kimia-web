'use client';

import DateCell from '@core/ui/date-cell';
import SimpleBar from 'simplebar-react';
import {useGetDocumentActivitiesQuery} from "@/services/documentQuery.ts";
import {activityTypes} from "@/config/constants.ts";
import {
    PiCheckBold,
    PiPencilBold,
    PiTrashBold,
    PiFileTextBold,
    PiThumbsUpBold,
    PiUserPlusBold,
    PiCalendarBlank,
    PiUploadBold,
    PiSignpostBold,
    PiQrCodeBold,
    PiChatCenteredDotsBold,
    PiXBold
} from 'react-icons/pi';
import React from "react";

export const activityIcons: Record<string, JSX.Element> = {
    C: <PiFileTextBold className="h-[22px] w-[22px] text-blue-600"/>,
    U: <PiPencilBold className="h-[22px] w-[22px] text-yellow-600"/>,
    RC: <PiQrCodeBold className="h-[22px] w-[22px] text-green-600"/>,
    D: <PiTrashBold className="h-[22px] w-[22px] text-red-600"/>,
    A: <PiThumbsUpBold className="h-[22px] w-[22px] text-green-700"/>,
    O: <PiSignpostBold className="h-[22px] w-[22px] text-purple-600"/>,
    V: <PiCheckBold className="h-[22px] w-[22px] text-teal-600"/>,
    R: <PiXBold className="h-[22px] w-[22px] text-red-700"/>,
    AS: <PiUserPlusBold className="h-[22px] w-[22px] text-indigo-600"/>,
    CM: <PiChatCenteredDotsBold className="h-[22px] w-[22px] text-gray-600"/>,
    UP: <PiUploadBold className="h-[22px] w-[22px] text-indigo-700"/>,
};

export default function ActivityDocument({id}: { id: string }) {
    const {data = []} = useGetDocumentActivitiesQuery({id});

    return (
        <div className="relative mt-7 w-full h-full">
            <SimpleBar className="relative -my-2 h-full w-full max-h-[calc(100vh-450px)] pb-5">
                <div
                    className="relative w-full space-y-5 before:absolute before:start-9 before:top-3 before:z-0 before:h-[calc(100%-24px)] before:w-1 before:translate-x-0.5 before:bg-gray-200">
                    {data.map((item: any, idx: any) => (
                        <div
                            className="relative z-10 mt-0.5 flex w-full bg-gray-0 dark:bg-gray-50 items-center @md:px-5 px-4 py-4 border rounded-lg shadow hover:shadow-md transition-shadow @md:gap-5 gap-4"
                            key={idx}>
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                                  {activityIcons[item.type as string] as any}
                                </span>
                            <div className="block">
                                <div className="text-gray-600">
                                    <strong className="font-semibold text-gray-900">
                                        {activityTypes[item.type as string] as string}
                                    </strong>{' '}
                                    <span>par</span>{' '}
                                    <span className="inline-block font-bold bg-gray-200/50 px-2 rounded">
                                        {item?.triggeredBy?.displayName}
                                    </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
                                    <PiCalendarBlank className="shrink-0 text-base text-gray-400"/>
                                    <DateCell
                                        //@ts-ignore
                                        date={item.createdAt}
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
