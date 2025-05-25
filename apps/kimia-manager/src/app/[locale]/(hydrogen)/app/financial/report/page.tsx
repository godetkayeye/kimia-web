import {metaObject} from '@config/site.config';
import FinancialDashboard from "@shared/financial/dashboard";

export const metadata = {
    ...metaObject('Rapport financier'),
};

export default function FinancialReportDashboardPage() {
    return <FinancialDashboard/>;
}
