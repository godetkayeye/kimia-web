import {metaObject} from '@/config/site.config.tsx';
import Dashboard from "@shared//dashboard";

export const metadata = {
    ...metaObject('Tableau de bord'),
};

export default function Page() {
    return <Dashboard/>;
}
