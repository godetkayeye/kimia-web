import { routes } from '@core/config/routes';
import PageHeader from '@/app/shared/page-header';
import { metaObject } from '@/config/site.config';
import CategoryTable from "@shared/articles/categories/list/table";
import HeaderActions from "@shared/articles/categories/header-actions";

export const metadata = {
  ...metaObject('Catégories d\'articles'),
};

const pageHeader = {
  title: 'Liste des catégories d\'articles',
  breadcrumb: [
    {
      href: routes.project.dashboard,
      name: 'Tableau de bord',
    },
    {
      href: routes.articles.list,
      name: 'Gestion des articles',
    },
    {
      href: routes.articles.categories.list,
      name: 'Catégories',
    },
    {
      name: 'Liste',
    },
  ],
};

export default function ArticleCategoriesListPage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <HeaderActions create upload />
      </PageHeader>
      <CategoryTable />
    </>
  );
}