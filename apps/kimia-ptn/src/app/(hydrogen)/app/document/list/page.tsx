"use client"

import PageHeader from "@shared//page-header.tsx";
import {useSession} from "next-auth/react";
import Link from "next/link";
import {Button} from "rizzui";
import {PiPlusBold} from "react-icons/pi";
import {routes} from "@/config/routes.ts";
import ListTable from "@shared//document/list";
import {useGetDocumentsQuery} from "@/services/documentQuery.ts";

const pageHeader = {
    title: 'Documents',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Documents',
        }
    ],
}

export default function Page() {
    const {data: session} = useSession();
    const {data = [], isLoading, error} = useGetDocumentsQuery({
        filters: {
            'statusExcluded[]': "['AR', 'RJ']",
            ...(session?.user?.roles?.includes('ROLE_ADMIN') ? {} : {
                'office[]': session?.user?.office?.id ? `api/offices/${session.user.office.id}` : '',
            }),
        }
    })

    return (<>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
                    {session?.user?.roles?.includes("ROLE_DOCUMENT_CREATE") && (
                        <Link
                            href={routes.document.create}
                            className="w-full @lg:w-auto"
                        >
                            <Button as="span" className="w-full @lg:w-auto">
                                <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                                Enregistrer un document
                            </Button>
                        </Link>
                    )}
                </div>
            </PageHeader>
            <div className="space-y-10 @container">
                <ListTable
                    data={data}
                    isWithFilter={true}
                    isWithPagination={true}
                    isLoading={isLoading}
                    error={error}
                    className="@3xl/pd:col-span-full @7xl/pd:col-span-8"
                />
            </div>
        </>
    );
}
