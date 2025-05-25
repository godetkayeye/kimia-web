"use client"

import {routes} from '@core/config/routes';
import PageHeader from '@shared/page-header';
import CreateDepartment from "@shared/departments/create/create-department";
import {useGetDepartmentQuery} from "@core/services/departmentQuery";

const pageHeader = {
    title: 'Modifier un département',
    breadcrumb: [
        {
            href: routes.organization.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.departments.list,
            name: 'Départements',
        },
        {
            name: 'Modifier un département',
        },
    ],
};

export default function Page({params}: any) {
    const {data = {}, isLoading, error} = useGetDepartmentQuery(params.id)

    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            {!isLoading && <CreateDepartment id={params.id} item={data}/>}
        </>
    );
}
