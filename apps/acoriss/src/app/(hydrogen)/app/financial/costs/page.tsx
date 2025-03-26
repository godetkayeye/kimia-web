import FinancialDashboard from '@shared//financial/dashboard';
import {metaObject} from '@/config/site.config.tsx';

export const metadata = {
    ...metaObject('Coûts'),
};

export default function FinancialPage() {
    return <FinancialDashboard/>;
}
