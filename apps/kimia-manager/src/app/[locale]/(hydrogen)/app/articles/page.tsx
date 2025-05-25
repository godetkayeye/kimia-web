import { routes } from '@core/config/routes';
import PageHeader from '@/app/shared/page-header';
import { metaObject } from '@/config/site.config';
import ArticleTable from '@shared/articles/list/table';
import HeaderActions from "@shared/articles/header-actions";

export const metadata = {
  ...metaObject('Articles'),
};

const pageHeader = {
  title: 'Liste des articles',
  breadcrumb: [
    {
      href: routes.project.dashboard,
      name: 'Tableau de bord',
    },
    {
      name: 'Articles',
    },
  ],
};

export default function ArticlesListPage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <HeaderActions create />
      </PageHeader>
      <ArticleTable />
    </>
  );
}