"use client"

import React, {useState} from "react";
import {routes} from '@/config/routes.ts';
import PageHeader from '@shared//page-header.tsx';
import DocumentNav from "@shared//document/details/nav.tsx";
import {useGetDocumentQuery} from "@/services/documentQuery.ts";
import {HeaderAction} from "@shared//document/actions";
import {useSession} from "next-auth/react";
import DocumentCommentForm from "@shared//document/details/comment-form.tsx";
import SimpleBar from "@core/ui/simplebar.tsx";
import cn from "@core/utils/class-names.ts";
import {Text} from "rizzui";
import FileViewer from "@shared//document/file-viewer.tsx";

type DocumentLayoutProps = {
    params: any;
    children: React.ReactNode;
};

const pageHeader = {
    title: 'Document',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.document.list,
            name: 'Documents',
        },
    ],
};

export default function DocumentLayout({params, children}: DocumentLayoutProps) {
    const {data = {}, isLoading} = useGetDocumentQuery(params.id)
    const {data: session} = useSession();
    const [current, setCurrent] = useState(0);

    return (
        <>
            <PageHeader
                title={data?.label}
                breadcrumb={[
                    ...pageHeader.breadcrumb,
                    {
                        name: data?.label ?? pageHeader.title,
                    },
                ]}
            >
                <div className="mt-4 flex items-center gap-3 @lg:mt-0">
                    {session?.user?.office?.action?.map((action: any, idx) => (
                        <HeaderAction action={action} document={data} key={idx}/>
                    ))}
                </div>
            </PageHeader>
            <div className="w-full h-full grid md:grid-cols-3 sm:grid-cols-1 gap-6">
                <div className="col-span-2 relative">
                    {!isLoading && data?.attachments?.length > 0 && (
                        <div>
                            {data.attachments.length > 1 && (
                                <SimpleBar className="mb-4">
                                    <div className="inline-grid grid-flow-col gap-2">
                                        {data.attachments.map((item, idx) => (
                                            <button
                                                key={`menu-${idx}`}
                                                className={cn(
                                                    'group relative cursor-pointer whitespace-nowrap py-2.5 font-medium text-gray-500 before:absolute before:bottom-0 before:left-0 before:z-[1] before:h-0.5 before:bg-gray-1000 before:transition-all hover:text-gray-900',
                                                    idx === current
                                                        ? 'before:visible before:w-full before:opacity-100'
                                                        : 'before:invisible before:w-0 before:opacity-0'
                                                )}
                                                onClick={() => setCurrent(idx)}
                                            >
                                                <span
                                                    className="inline-flex rounded-md px-2.5 py-1.5 font-medium transition-all duration-200 group-hover:bg-gray-100/70">
                                                    {item?.label ?? `Fichier #${idx + 1}`}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </SimpleBar>
                            )}
                            <FileViewer
                                attachments={data.attachments}
                                current={current}
                            />
                        </div>
                    )}

                </div>
                <div className="col-span-1">
                    <DocumentNav id={params.id} className="2xl:top-[72px] mb-5"/>
                    <div
                        className="flex flex-col w-full h-[calc(100vh-175px)] overflow-y-auto custom-scrollbar relative">
                        <div className="grow divide-y space-y-4 px-2">
                            {children}
                        </div>
                        {session?.user?.roles?.includes("ROLE_COMMENT_CREATE") && (
                            <div className="absolute bottom-[100px] w-full">
                                <DocumentCommentForm document={data}/>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
