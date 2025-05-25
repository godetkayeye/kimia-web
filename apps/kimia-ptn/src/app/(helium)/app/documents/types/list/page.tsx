"use client"

import PageHeader from "@shared/page-header";
import {routes} from "@/config/routes";
import ModalButton from "@shared/modal-button";
import useAuth from "@/hooks/use-auth";
import CreateDocumentType from "@shared/departments/types/create/create-document-type";
import ListTable from "@shared/departments/types/list";

const pageHeader = {
    title: 'Types de documents',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.documents.list,
            name: 'Documents',
        },
        {
            name: 'Types de documents',
        }
    ],
};

export default function Page() {
    const {hasPermission} = useAuth();

    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
                    {hasPermission("ROLE_DOCUMENT_TYPE_CREATE") && (
                        <ModalButton
                            label="Créer un type de document"
                            view={<CreateDocumentType />}
                            customSize="600px"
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