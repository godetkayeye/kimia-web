
import { notFound } from "next/navigation";
import PageHeader from "@/app/shared/page-header";
import { metaObject } from "@/config/site.config";
import { routes } from "@/config/routes";
import CreateEditMemberPage from "@shared//members/create-edit";
import {getMember} from "@/services/members";

export const metadata = {
    ...metaObject('Modifier le membre'),
};

const pageHeader = {
    title: 'Modifier un membre',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.members.list,
            name: 'Gestion de membres',
        },
        {
            name: 'Modifier membre',
        },
    ],
};


export default async function Page({ params }: { params: { id: string } }) {
    let member;
    
    try {
        member = await getMember(params.id);
    } catch (error) {
       notFound();
    }

    if (!member) {
        //notFound();
    }

    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
            <CreateEditMemberPage id={params.id} member={member} />
        </>
    );
}