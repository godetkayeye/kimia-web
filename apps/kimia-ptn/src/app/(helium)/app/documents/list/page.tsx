"use client"

import PageHeader from "@shared/page-header";
import Link from "next/link";
import {Button} from "rizzui";
import {PiPlusBold} from "react-icons/pi";
import {routes} from "@/config/routes";
import ListTable from "@shared/documents/list";
import {useGetDocumentsQuery} from "@core/services/documentQuery";
import useAuth from "@/hooks/use-auth";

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
    const {member, hasPermission} = useAuth();
    const {data = [], isLoading, error} = useGetDocumentsQuery({
        filters: {
            'statusExcluded[]': "['AR', 'RJ']",
            ...(hasPermission('ROLE_ADMIN') ? {} : {
                'department[]': member?.department?.id ? `api/departments/${member.department.id}` : '',
            }),
        }
    })

    return (<>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
                    {hasPermission("ROLE_DOCUMENT_CREATE") && (
                        <Link
                            href={routes.documents.create}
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
