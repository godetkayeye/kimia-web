import { routes } from '@core/config/routes';
import PageHeader from '@/app/shared/page-header';
import { metaObject } from '@/config/site.config';
import ImportCategoriesForm from '@/app/shared/articles/categories/import-form';

export const metadata = {
  ...metaObject('Importer des catégories d\'articles'),
};

const pageHeader = {
  title: 'Importer des catégories d\'articles',
  breadcrumb: [
    {
      href: routes.project.dashboard,
      name: 'Tableau de bord',
    },
    {
      href: routes.articles.categories.list,
      name: 'Gestion des catégories',
    },
    {
      name: 'Importer',
    },
  ],
};

export default function ImportArticleCategoriesPage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <ImportCategoriesForm />
    </>
  );
}