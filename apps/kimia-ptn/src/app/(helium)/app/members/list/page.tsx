import PageHeader from "@shared//page-header.tsx";
import {routes} from "@/config/routes.ts";
import ListTable from "@shared/members/list";
import ModalButton from "@shared//modal-button.tsx";
import Create from "@shared/members/create/create.tsx";

const pageHeader = {
    title: 'Membres',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.members.list,
            name: 'Ressources humaines',
        },
        {
            name: 'Membres',
        }
    ],
};

export default function Page() {

    return (<>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
                    <ModalButton
                        label="Enregistrer un membre"
                        view={<Create/>}
                        customSize="600px"
                        className="mt-0 w-full @lg:w-auto"
                    />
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
