import FinancialOperationDashboard from 'src/app/shared/financial/boxes/operations';
import {metaObject} from '@/config/site.config.tsx';

export const metadata = {
    ...metaObject('Rapport financier'),
};

export default function FinancialReportDashboardPage() {
    return <FinancialOperationDashboard/>;
}
