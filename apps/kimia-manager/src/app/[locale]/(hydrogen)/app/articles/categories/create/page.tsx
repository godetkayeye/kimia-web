import { routes } from '@core/config/routes';
import PageHeader from '@/app/shared/page-header';
import { metaObject } from '@/config/site.config';
import CreateEditCategoryForm from '@shared/articles/categories/create-edit-category-form';

export const metadata = {
  ...metaObject('Créer une catégorie d\'articles'),
};

const pageHeader = {
  title: 'Créer une catégorie d\'articles',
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
      name: 'Créer',
    },
  ],
};

export default function CreateArticleCategoryPage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <CreateEditCategoryForm />
    </>
  );
}