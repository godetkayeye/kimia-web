import PageHeader from "@shared/page-header";
import ListTable from "@shared/members/attendances/list";
import ModalButton from "@shared/modal-button";
import CreatePresence from "@shared/members/attendances/create/create-presence";
import {routes} from "@config/routes";

const pageHeader = {
    title: 'Présences',
    breadcrumb: [
        {
            href: routes.organization.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.members.list,
            name: 'Ressources humaines',
        },
        {
            name: 'Présences',
        }
    ],
}

export default function Page() {
    return (<>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
                    <ModalButton
                        label="Nouvelle présence"
                        view={<CreatePresence/>}
                        customSize="600px"
                        className="mt-0 w-full @lg:w-auto"
                    />
                </div>
            </PageHeader>
            <div className="space-y-10 @container">
                <ListTable isWithFilter={true} isWithPagination={true}/>
            </div>
        </>
    );
}
