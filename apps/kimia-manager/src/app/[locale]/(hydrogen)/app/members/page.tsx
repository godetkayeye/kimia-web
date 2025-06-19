import {metaObject} from '@/config/site.config';
import SupportDashboard from '@shared/members/dashboard'

export const metadata = {
    ...metaObject('Support'),
};

export default function SupportDashboardPage() {
    return <SupportDashboard/>;
}
