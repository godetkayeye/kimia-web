import {routes} from "@/config/routes.ts";
import ProfileListTable from "@/app/shared/members/profiles/profile-list-table";
import PageHeader from "@shared//page-header.tsx";
import ModalButton from "@shared//modal-button.tsx";
import CreateProfileForm from "@shared//members/profiles/create-profile-form.tsx";

const pageHeader = {
    title: 'Profiles',
    breadcrumb: [
        {
            href: routes.project.dashboard,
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
                        view={<CreateProfileForm />}
                        className="mt-0 w-full @lg:w-auto"
                        customSize={'900px'}
                    />
                </div>
            </PageHeader>
            <div className="mt-6">
                <ProfileListTable/>
            </div>
        </>
    );
}