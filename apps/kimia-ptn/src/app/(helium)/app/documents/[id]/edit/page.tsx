"use client"

import {routes} from '@/config/routes.ts';
import PageHeader from '@shared//page-header.tsx';
import CreateDocument from "@shared/documents/create/create-document.tsx";
import {useGetDocumentQuery} from "@/services/documentQuery.ts";

const pageHeader = {
    title: 'Modifier un document',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.document.list,
            name: 'Documents',
        },
        {
            name: 'Modifier un document',
        },
    ],
};

export default function Page({params}) {
    const {data = {}, isLoading} = useGetDocumentQuery(params.id);

    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            {!isLoading && <CreateDocument id={params.id} document={data}/>}
        </>
    );
}
