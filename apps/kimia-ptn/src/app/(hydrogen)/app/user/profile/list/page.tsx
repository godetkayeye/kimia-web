import PageHeader from "@shared//page-header.tsx";
import {routes} from "@/config/routes.ts";
import ListTable from "@shared//user/profile/list";
import ModalButton from "@shared//modal-button.tsx";
import Create from "@shared//user/profile/create/create.tsx";

const pageHeader = {
    title: 'Profiles',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.user.list,
            name: 'Ressources humaines',
        },
        {
            name: 'Profiles',
        }
    ],
};

export default function Page() {

    return (<>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
                    <ModalButton
                        label="Créer un profile"
                        view={<Create/>}
                        customSize="900px"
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
