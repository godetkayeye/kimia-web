import {metaObject} from '@/config/site.config.tsx';
import FinancialReportDashboard from "@shared//financial/report";

export const metadata = {
    ...metaObject('Rapport financier'),
};

export default function FinancialReportDashboardPage() {
    return <FinancialReportDashboard/>;
}
