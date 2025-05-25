"use client";

import StatCards from "./stat-cards";
import DocumentStats from "@shared//dashboard/DocumentStats";
import PlanningStats from "@shared//dashboard/PlanningStats";
import {useGetStatResourcesQuery} from "@/services/statResourceQuery";
import {useSession} from "next-auth/react";
import {useGetDocumentsQuery} from "@core/services/documentQuery";
import ListTable from "@shared/documents/list";
import useAuth from "@/hooks/use-auth";

export default function Dashboard() {
    const {user, hasPermission} = useAuth();
    const {data: stats = {}} = useGetStatResourcesQuery();
    const {data: documents = [], isLoading, error} = useGetDocumentsQuery({
        filters: {
            'statusExcluded[]': "['AR', 'RJ']",
            ...(hasPermission('ROLE_ADMIN') ? {} : {
                'department[]': user?.department?.id ? `api/departments/${user.department.id}` : '',
            }),
        }
    })

    const hasDocumentStatsAccess = hasPermission("ROLE_DOCUMENT_STATS");
    const hasPlanningStatsAccess = hasPermission("ROLE_PLANNING_STATS");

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
