import PageHeader from "@shared/page-header";
import {routes} from "@/config/routes";
import ListTable from "@shared/members/profile/list";
import ModalButton from "@shared/modal-button";
import Create from "@shared/members/profile/create/create";

const pageHeader = {
    title: 'Profiles',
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
