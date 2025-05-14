"use client"

import PageHeader from "@shared//page-header.tsx";
import Link from "next/link";
import {Button} from "rizzui";
import {PiPlusBold} from "react-icons/pi";
import {routes} from "@/config/routes.ts";
import {useGetGoalsQuery} from "@/services/goalQuery.ts";
import Overview from "@shared//goal/overview";

const pageHeader = {
    title: 'Résumé des objectifs',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Résumé des objectifs',
        }
    ],
};

export default function Page() {
    const {data = [], isLoading, error} = useGetGoalsQuery({})

    return (<>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
                    <Link
                        href={routes.goal.create}
                        className="w-full @lg:w-auto"
                    >
                        <Button as="span" className="w-full @lg:w-auto">
                            <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                            Nouvel objectif
                        </Button>
                    </Link>
                </div>
            </PageHeader>
            <div className="space-y-10 @container">
                <Overview
                    data={data}
                    isWithFilter={true}
                    isLoading={isLoading}
                    error={error}
                    className="@3xl/pd:col-span-full @7xl/pd:col-span-8 space-y-6"
                />
            </div>
        </>
    );
}
