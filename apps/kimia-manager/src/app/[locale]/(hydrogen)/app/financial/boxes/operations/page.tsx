import {metaObject} from '@/config/site.config';
import FinancialOperationDashboard from "@shared/financial/boxes/operations";

export const metadata = {
    ...metaObject('Rapport financier'),
};

export default function FinancialReportDashboardPage() {
    return <FinancialOperationDashboard/>;
}
