"use client"

import {routes} from '@/config/routes.ts';
import PageHeader from '@shared//page-header.tsx';
import CreateDepartment from "@shared/departments/create/create-department.tsx";
import {useGetOfficeQuery} from "@/services/officeQuery.ts";

const pageHeader = {
    title: 'Modifier un département',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.office.list,
            name: 'Départements',
        },
        {
            name: 'Modifier un département',
        },
    ],
};

export default function Page({params}: any) {
    const {data = {}, isLoading, error} = useGetOfficeQuery(params.id)

    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            {!isLoading && <CreateDepartment id={data?.id} item={data}/>}
        </>
    );
}
