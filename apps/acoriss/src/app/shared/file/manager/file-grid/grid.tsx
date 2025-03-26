'use client';

import cn from '@core/utils/class-names';
import {Button, Title} from 'rizzui';
import ProjectWriteIcon from "@core/components/icons/project-write.tsx";
import {setCookie} from "cookies-next";
import {organizationCookiesKey} from "@/config/constants.ts";
import {Project} from "@/types";
import {useConnectProjectMutation} from "@/services/projectQuery.ts";
import {routes} from "@/config/routes.ts";

export default function Grid({data}: { data: object[]; }) {
    return (
        <div className="@container">
            <div className="grid grid-cols-1 gap-5 @md:grid-cols-2 @2xl:grid-cols-3 @3xl:grid-cols-4 @7xl:grid-cols-5">
                {data?.map((item: any, index: number) => (
                    <Card item={item} key={index}/>
                ))}
            </div>
        </div>
    );
}

export function Card({item, className}: {
    item: Project;
    className?: string
}) {
    const [connectProject, {isLoading}] = useConnectProjectMutation()

    const connectToProject = async (project: Project) => {
        try {
            const response = await connectProject({project: `${project.id}`}).unwrap();
            const {token} = response
            setCookie(organizationCookiesKey, JSON.stringify({...project, token: token}));
            window.location.replace(routes.project.dashboard);
        } catch (e) {
            console.error("An error occurred while connecting to the project:", e);
        }
    }

    return (
        <div
            className={cn(
                'relative flex flex-col rounded-xl overflow-hidden shadow-lg border border-gray-200 hover:shadow-xl',
                className
            )}
        >
            <div className="h-20 bg-gradient-to-r from-primary to-primary-dark flex items-center justify-center">
                <ProjectWriteIcon className="h-8 w-8 text-white"/>
            </div>
            <div className="flex flex-col justify-between flex-1 p-4">
                <Title
                    as="h4"
                    className="text-lg font-semibold text-gray-800 leading-tight"
                    title={item?.name}
                >
                    {item?.name}
                </Title>
            </div>
            <div className="mt-auto bg-gray-50 border-t border-gray-200 p-4">
                <Button
                    isLoading={isLoading}
                    className="w-full text-sm font-medium"
                    onClick={() => connectToProject(item)}
                >
                    Se connecter
                </Button>
            </div>
        </div>
    );
}
