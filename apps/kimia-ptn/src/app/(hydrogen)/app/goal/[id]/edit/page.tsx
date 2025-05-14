"use client"

import {routes} from '@/config/routes.ts';
import PageHeader from '@shared//page-header.tsx';
import {useGetGoalQuery} from "@/services/goalQuery.ts";
import CreateGoal from "@shared//goal/create/create-goal.tsx";

const pageHeader = {
    title: 'Modifier un objectif',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.goal.list,
            name: 'Objectifs',
        },
        {
            name: 'Modifier un objectif',
        },
    ],
};

export default function Page({params}: any) {
    const {data = {}, isLoading, error} = useGetGoalQuery(params.id)

    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            {!isLoading && <CreateGoal id={data?.id} item={data}/>}
        </>
    );
}
