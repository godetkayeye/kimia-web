import {PiPlusBold} from 'react-icons/pi';
import {routes} from '@/config/routes';
import {Button} from 'rizzui';
import PageHeader from '@/app/shared/page-header';
import {TabList} from '@/app/shared/support/inbox/inbox-tabs';
import SupportInbox from '@/app/shared/support/inbox';
import {metaObject} from '@/config/site.config';

export const metadata = {
    ...metaObject('Discussions'),
};

const pageHeader = {
    title: 'Discussions',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.team.members,
            name: 'Équipes',
        },
        {
            name: 'Discussions',
        },
    ],
};

export default function SupportInboxPage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <Button className="mt-4 w-full @lg:mt-0 @lg:w-auto">
                    <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                    Démarrer une discussion
                </Button>
            </PageHeader>

            <TabList/>

            <SupportInbox/>
        </>
    );
}
