import {Box} from "rizzui";
import PageHeader from "@shared//page-header.tsx";
import {routes} from "@/config/routes.ts";
import ReportStats from "@shared//financial/report/report-stats.tsx";
import ExpenseReport from "@shared//financial/report/expense-report.tsx";
import MonthlyExpensesGrowth from "@shared//financial/report/monthly-expenses-growth.tsx";
import ExportButton from "@shared//export-button.tsx";
import {eventData} from "@/data/event-data.ts";

const pageHeader = {
    title: 'Rapport Financier',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.financial.costs,
            name: 'Coûts',
        },
        {
            name: 'Rapport financier',
        },
    ],
}

export default function FinancialReportDashboard() {
    return (
        <Box className="@container/jd">
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex items-center gap-3 @lg:mt-0">
                    <ExportButton
                        data={eventData}
                        fileName="event_data"
                        header="ID,Title,Description,Location,Start,end"
                    />
                </div>
            </PageHeader>
            <div className="flex flex-col gap-10">
                <ReportStats/>
                <div className="grid grid-cols-1 gap-5 @4xl:grid-cols-2 2xl:gap-x-6 2xl:gap-y-7 3xl:gap-8">
                    <ExpenseReport/>
                    <MonthlyExpensesGrowth/>
                </div>
            </div>
        </Box>
    );
}
