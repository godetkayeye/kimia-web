import {metaObject} from '@/config/site.config.tsx';
import ExportButton from '@shared//export-button.tsx';
import ModalButton from '@shared//modal-button.tsx';
import PageHeader from '@shared//page-header.tsx';
import {routes} from '@/config/routes.ts';
import {eventData} from '@/data/event-data.ts';
import PlanningForm from '@shared//planning/planning-form.tsx';
import PlanningCalendarView from "@shared//planning";

export const metadata = {
    ...metaObject('Calendrier de réunion'),
};

const pageHeader = {
    title: 'Calendrier de réunion',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Calendrier de réunion',
        },
    ],
};

export default function Page() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex items-center gap-3 @lg:mt-0">
                    <ModalButton
                        label="Créer une réunion"
                        view={<PlanningForm type="C"/>}
                        customSize="900px"
                        className="mt-0 w-full @lg:w-auto"
                    />
                </div>
            </PageHeader>
            <PlanningCalendarView type="C"/>
        </>
    );
}
