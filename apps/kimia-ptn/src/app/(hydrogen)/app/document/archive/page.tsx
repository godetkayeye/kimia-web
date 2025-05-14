"use client"

import PageHeader from "@shared//page-header.tsx";
import {routes} from "@/config/routes.ts";
import ListTable from "@shared//document/list";
import {useGetDocumentsQuery} from "@/services/documentQuery.ts";

const pageHeader = {
    title: 'Archive',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Archive documents',
        }
    ],
};

export default function Page() {
    const {data = [], isLoading, error} = useGetDocumentsQuery({filters: {'status[]': 'AR'}})

    return (<>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            <div className="space-y-10 @container">
                <ListTable
                    data={data}
                    isWithFilter={true}
                    isWithPagination={true}
                    isLoading={isLoading}
                    error={error}
                    className="@3xl/pd:col-span-full @7xl/pd:col-span-8"
                />
            </div>
        </>
    );
}
