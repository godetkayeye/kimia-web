'use client';

import ExportButton from '@shared//export-button.tsx';
import ModalButton from '@shared//modal-button.tsx';
import PageHeader from '@shared//page-header.tsx';
import {routes} from '@/config/routes.ts';
import {eventData} from '@/data/event-data.ts';
import PlanningForm from '@shared//planning/planning-form.tsx';

const pageHeader = {
    title: 'Planning',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau',
        },
        {
            href: routes.planning.calendar,
            name: 'Planning',
        },
    ],
};

function PlanningPageHeader() {
    return (
        <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
            <div className="mt-4 flex items-center gap-3 @lg:mt-0">
                <ExportButton
                    data={eventData}
                    fileName="event_data"
                    header="ID,Title,Description,Location,Start,end"
                />
                <ModalButton
                    label="Créer un planning"
                    view={<PlanningForm/>}
                    customSize="900px"
                    className="mt-0 w-full @lg:w-auto"
                />
            </div>
        </PageHeader>
    );
}

export default PlanningPageHeader;
