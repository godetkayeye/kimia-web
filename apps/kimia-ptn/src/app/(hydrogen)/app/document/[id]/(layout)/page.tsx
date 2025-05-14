"use client"

import {Badge, Title, Button} from "rizzui";
import {useGetDocumentQuery} from "@/services/documentQuery.ts";
import DateCell from "@core/ui/date-cell.tsx";
import {QRCodeSVG} from "qrcode.react";
import React, {useRef} from "react";
import {useReactToPrint} from "react-to-print";
import {PiPrinter} from "react-icons/pi";
import {prioritiesColors, priorityLabel, status, statusColors, typesLabel} from "@shared//document/select-options.ts";

export default function Page({params}: { params: any }) {
    const {data = {}} = useGetDocumentQuery(params.id)
    const printRef = useRef(null);
    const handlePrint = useReactToPrint({
        contentRef: printRef,
    });

    return (
        <div className="max-h-[calc(100vh-450px)]">
            <div className="relative space-y-5">
                <div className="">
                    <Title as="h3" className="text-base font-semibold sm:text-lg mb-5">
                        Détails du document
                    </Title>
                    <div className="flex flex-col">
                        <ul className="grid grid-cols-1 gap-2.5 @3xl:col-span-full @3xl:mb-2 @5xl:col-span-1 @5xl:mb-0">
                            <li className="flex items-center gap-3 justify-between">
                                <span className="font-semibold text-gray-900">Titre :</span>
                                <span className="text-sm font-semibold text-gray-700">
                                {data.label}
                            </span>
                            </li>
                            <li className="flex items-center gap-3 justify-between">
                                <span className="font-semibold text-gray-900">Réference du document :</span>
                                <span className="text-sm font-semibold text-gray-700">
                                    {data.reference ?? 'N/A'}
                                </span>
                            </li>
                            <li className="flex items-center gap-3 justify-between">
                                <span className="font-semibold text-gray-900">Type du document :</span>
                                <span className="text-sm font-semibold text-gray-700">
                                    {typesLabel[data.type as string] as string}
                                </span>
                            </li>
                            <li className="flex items-center gap-3 justify-between">
                                <span className="font-semibold text-gray-900">Priorité du document :</span>
                                <div className="flex items-center gap-2">
                                    {data?.priority ? (<>
                                        <Badge
                                            renderAsDot
                                            color={prioritiesColors[data.priority as string] as any}
                                        />
                                        <span className="text-sm font-semibold text-gray-700">
                                            {priorityLabel[data.priority as string] as string}
                                        </span>
                                    </>) : (
                                        <span className="text-sm font-semibold text-gray-700">N/A</span>
                                    )}
                                </div>
                            </li>
                            <li className="flex items-center gap-3 justify-between">
                                <span className="font-semibold text-gray-900">État du document :</span>
                                <Badge
                                    variant="outline"
                                    className="min-w-[9px] font-medium"
                                    color={statusColors[data.status as keyof typeof statusColors] as any}
                                >
                                    {status[data.status]}
                                </Badge>
                            </li>
                            <li className="flex items-center gap-3 justify-between">
                                <span className="font-semibold text-gray-900">Lieu du document :</span>
                                <p className="text-sm font-semibold text-gray-700">
                                    {data?.office?.label}
                                </p>
                            </li>
                            <li className="flex items-center gap-3 justify-between">
                                <span className="font-semibold text-gray-900">Document ajouté par :</span>
                                <span className="text-sm font-semibold text-gray-700">
                                        {data?.addedBy?.displayName}
                                </span>
                            </li>
                            {data?.validatedBy && (
                                <>
                                    <li className="flex items-center gap-3 justify-between">
                                        <span className="font-semibold text-gray-900">Validé par :</span>
                                        <span className="text-sm font-semibold text-gray-700">
                                        {data?.validatedBy?.displayName}
                                    </span>
                                    </li>
                                    <li className="flex items-center gap-3 justify-between">
                                        <span className="font-semibold text-gray-900">Date de validation :</span>
                                        <span className="text-sm font-semibold text-gray-700">
                                            <DateCell
                                                dateFormat="DD/MM/YYYY à HH:mm"
                                                date={new Date(data.validatedAt)}
                                            />
                                        </span>
                                    </li>
                                </>
                            )}
                            <li className="flex items-center gap-3 justify-between">
                                <span className="font-semibold text-gray-900">Date de création :</span>
                                <span className="text-sm font-semibold text-gray-700">
                                    <DateCell dateFormat="DD/MM/YYYY à HH:mm" date={new Date(data.createdAt)}/>
                                </span>
                            </li>
                            <li className="flex items-center gap-3 justify-between">
                                <span className="font-semibold text-gray-900">Dernière mise à jour :</span>
                                <span className="text-sm font-semibold text-gray-700">
                                    <DateCell dateFormat="DD/MM/YYYY à HH:mm" date={new Date(data.updatedAt)}/>
                                </span>
                            </li>
                        </ul>
                        {data?.reference && data.status === "RC" && (
                            <div
                                className="rounded-md space-y-2 p-2 gap-1 flex flex-col items-center justify-center"
                            >
                                <div
                                    className="bg-white rounded-md w-24 pt-2 pb-1 px-2 border border-gray-200 text-center"
                                    ref={printRef}
                                >
                                    <QRCodeSVG
                                        value={data.reference}
                                        className="w-full h-full"
                                    />
                                    <p className="text-[6px] mt-1 mx-0 mb-0 text-black">{data.reference}</p>
                                </div>
                                <Button
                                    as="span"
                                    size="sm"
                                    className="@lg:w-auto cursor-pointer w-38"
                                    variant="outline"
                                    onClick={() => handlePrint()}
                                >
                                    <PiPrinter className="me-1.5 h-[17px] w-[17px]"/>
                                    Imprimer l&#39;AR
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
