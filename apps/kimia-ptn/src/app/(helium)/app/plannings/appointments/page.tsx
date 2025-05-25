import {metaObject} from '@/config/site.config.tsx';
import ModalButton from '@shared//modal-button.tsx';
import PageHeader from '@shared//page-header.tsx';
import {routes} from '@/config/routes.ts';
import PlanningForm from '@shared//planning/planning-form.tsx';
import PlanningCalendarView from "@shared//planning";

export const metadata = {
    ...metaObject('Calendrier de rendez-vous'),
};

const pageHeader = {
    title: 'Calendrier de rendez-vous',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Calendrier de rendez-vous',
        },
    ],
};

export default function Page() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex items-center gap-3 @lg:mt-0">
                    <ModalButton
                        label="Créer un rendez-vous"
                        view={<PlanningForm type="R"/>}
                        customSize="900px"
                        className="mt-0 w-full @lg:w-auto"
                    />
                </div>
            </PageHeader>
            <PlanningCalendarView type="R"/>
        </>
    );
}
