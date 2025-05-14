'use client';

import cn from '@core//utils/class-names';
import MetricCard from '@core//components/cards/metric-card';
import WidgetCard from '@core//components/cards/widget-card';
import SimpleBar from '@core//ui/simplebar';
import FolderIcon from '@core//components/icons/folder-solid';
import CalendarTwoIcon from '@core//components/icons/calendar-two';
import {routes} from '@/config/routes';
import {useGetDocumentsQuery} from "@/services/documentQuery.ts";
import {useGetGoalsQuery} from "@/services/goalQuery.ts";
import {useGetPlanningsQuery} from "@/services/planningQuery.ts";
import {useGetUsersQuery} from "@/services/userQuery.ts";
import {TbTargetArrow} from "react-icons/tb";
import {PiUsersDuotone} from "react-icons/pi";
import {useSession} from "next-auth/react";


export default function StatCards({className}: { className?: string }) {
    const {data: session} = useSession();
    const {data: documents = []} = useGetDocumentsQuery({
        filters: {
            'statusExcluded[]': 'AR',
            ...(session?.user?.roles?.includes('ROLE_ADMIN') ? {} : {
                'office[]': session?.user?.office?.id ? `api/offices/${session.user.office.id}` : '',
            }),
        }
    })
    const {data: goals = []} = useGetGoalsQuery({})
    const {data: plannings = []} = useGetPlanningsQuery({})
    const {data: members = []} = useGetUsersQuery({})

    const metricCards = [
        {
            role: "ROLE_DOCUMENT_LIST",
            title: "Documents (en cours)",
            metric: documents?.length,
            icon: <FolderIcon className="h-7 w-7"/>,
            url: routes.document.list,
        },
        {
            role: "ROLE_USER_LIST",
            title: "Membres",
            metric: members?.length,
            icon: <PiUsersDuotone className="h-7 w-7"/>,
            url: routes.user.list,
        },
        {
            role: "ROLE_PLANNING_LIST",
            title: "Planning",
            metric: plannings?.length,
            icon: <CalendarTwoIcon className="h-7 w-7"/>,
            url: routes.planning.calendar.mission,
        },
        {
            role: "ROLE_GOAL_LIST",
            title: "Objectifs",
            metric: goals?.length,
            icon: <TbTargetArrow className="h-7 w-7"/>,
            url: routes.goal.overview,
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
                        session?.user?.roles?.includes(role) ? (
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
