"use client"

import PageHeader from "@shared//page-header.tsx";
import {useSession} from "next-auth/react";
import {routes} from "@/config/routes.ts";
import ListTable from "@shared//report/list";
import ModalButton from "@shared//modal-button.tsx";
import CreateReport from "@shared//report/create/create.tsx";

const pageHeader = {
    title: 'Rapports',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Rapports',
        }
    ],
}

export default function Page() {
    const {data: session} = useSession();

    return (<>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
                    {session?.user?.roles?.includes("ROLE_REPORT_CREATE") && (
                        <ModalButton
                            label="Générer un rapport"
                            view={<CreateReport/>}
                            customSize="650px"
                            className="mt-0 w-full @lg:w-auto"
                        />
                    )}
                </div>
            </PageHeader>
            <div className="space-y-10 @container">
                <ListTable
                    isWithFilter={true}
                    isWithPagination={true}
                    className="@3xl/pd:col-span-full @7xl/pd:col-span-8"
                />
            </div>
        </>
    );
}
