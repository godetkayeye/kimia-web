"use client";

import StatCards from "./stat-cards";
import DocumentStats from "@shared//dashboard/DocumentStats";
import PlanningStats from "@shared//dashboard/PlanningStats";
import {useGetStatResourcesQuery} from "@/services/statResourceQuery";
import {useSession} from "next-auth/react";
import {useGetDocumentsQuery} from "@/services/documentQuery";
import ListTable from "../document/list";

export default function Dashboard() {
    const {data: session} = useSession();
    const {data: stats = {}} = useGetStatResourcesQuery();
    const {data: documents = [], isLoading, error} = useGetDocumentsQuery({
        filters: {
            'statusExcluded[]': "['AR', 'RJ']",
            ...(session?.user?.roles?.includes('ROLE_ADMIN') ? {} : {
                'office[]': session?.user?.office?.id ? `api/offices/${session.user.office.id}` : '',
            }),
        }
    })

    const userRoles = session?.user.roles ?? [];
    const hasDocumentStatsAccess = userRoles.includes("ROLE_DOCUMENT_STATS");
    const hasPlanningStatsAccess = userRoles.includes("ROLE_PLANNING_STATS");

    return (
        <div className="space-y-5">
            <StatCards/>
            <div className="grid lg:grid-cols-2 grid-cols-1 gap-6 @[59rem]:gap-7 3xl:gap-8">
                {hasDocumentStatsAccess && (
                    <DocumentStats data={stats.document ?? []}/>
                )}
                {hasPlanningStatsAccess && (
                    <PlanningStats data={stats.plannings ?? []}/>
                )}
            </div>

            {!(hasDocumentStatsAccess || hasPlanningStatsAccess) && (
                <div className="space-y-10 @container">
                    <ListTable
                        data={documents}
                        isWithFilter={true}
                        isWithPagination={true}
                        isLoading={isLoading}
                        error={error}
                        className="@3xl/pd:col-span-full @7xl/pd:col-span-8"
                    />
                </div>
            )}
        </div>
    );
}
