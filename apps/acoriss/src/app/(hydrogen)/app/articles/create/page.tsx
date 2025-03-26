import {routes} from '@/config/routes.ts';
import PageHeader from '@shared//page-header.tsx';
import {metaObject} from '@/config/site.config.tsx';
import CreateEditArticle from "@shared//article/create-edit";

export const metadata = {
    ...metaObject('Enregistrer un matériau'),
};

const pageHeader = {
    title: 'Enregistrer un article',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.articles.list,
            name: 'Articles',
        },
        {
            name: 'Enregistrer un article',
        },
    ],
};

export default function Page() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            <CreateEditArticle/>
        </>
    );
}
