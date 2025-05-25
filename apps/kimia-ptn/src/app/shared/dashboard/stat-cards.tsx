'use client';

import cn from '@core/utils/class-names';
import MetricCard from '@core/components/cards/metric-card';
import WidgetCard from '@core/components/cards/widget-card';
import SimpleBar from '@core/ui/simplebar';
import FolderIcon from '@core/components/icons/folder-solid';
import CalendarTwoIcon from '@core/components/icons/calendar-two';
import {routes} from '@/config/routes';
import {useGetDocumentsQuery} from "@core/services/documentQuery";
import {useGetGoalsQuery} from "@/services/goalQuery";
import {useGetPlanningsQuery} from "@/services/planningQuery";
import {useGetCurrentMemberQuery, useGetMembersQuery} from "@core/services/memberQuery";
import {TbTargetArrow} from "react-icons/tb";
import {PiUsersDuotone} from "react-icons/pi";
import useAuth from "@/hooks/use-auth";


export default function StatCards({className}: { className?: string }) {
    const {hasPermission} = useAuth();
    const {data: member} = useGetCurrentMemberQuery()
    const {data: documents = []} = useGetDocumentsQuery({
        filters: {
            'statusExcluded[]': 'AR',
            ...(hasPermission('ROLE_ADMIN') ? {} : {
                'department[]': member?.department?.id ? `api/departments/${member.department.id}` : '',
            }),
        }
    })
    const {data: goals = []} = useGetGoalsQuery({})
    const {data: plannings = []} = useGetPlanningsQuery({})
    const {data: members = []} = useGetMembersQuery({})

    const metricCards = [
        {
            role: "ROLE_DOCUMENT_LIST",
            title: "Documents (en cours)",
            metric: documents?.length,
            icon: <FolderIcon className="h-7 w-7"/>,
            url: routes.documents.list,
        },
        {
            role: "ROLE_USER_LIST",
            title: "Membres",
            metric: members?.length,
            icon: <PiUsersDuotone className="h-7 w-7"/>,
            url: routes.members.list,
        },
        {
            role: "ROLE_PLANNING_LIST",
            title: "Planning",
            metric: plannings?.length,
            icon: <CalendarTwoIcon className="h-7 w-7"/>,
            url: routes.plannings.calendar.missions,
        },
        {
            role: "ROLE_GOAL_LIST",
            title: "Objectifs",
            metric: goals?.length,
            icon: <TbTargetArrow className="h-7 w-7"/>,
            url: routes.goals.overview,
        },
    ];

    return (
        <WidgetCard
            rounded="lg"
            className={className}
            title="Informations générales"
            headerClassName="mb-2 @2xl:mb-5"
        >
            <SimpleBar>
                <div className="grid grid-flow-col gap-5 pb-1">
                    {metricCards.map(({role, title, metric, icon, url}) =>
                        hasPermission(role) ? (
                            <MetricCard
                                key={role}
                                title={title}
                                metric={metric}
                                icon={icon}
                                url={url}
                                className="min-w-[240px] border-0 p-1 @2xl:min-w-[280px] lg:p-1"
                                contentClassName="ps-5"
                                iconClassName={cn('@5xl:w-20 @5xl:h-20 h-16 w-16')}
                                chartClassName="hidden @[200px]:flex @[200px]:items-center h-14 w-24"
                            />
                        ) : null
                    )}
                </div>
            </SimpleBar>
        </WidgetCard>
    );
}
