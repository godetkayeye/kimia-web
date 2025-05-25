import { routes } from '@core/config/routes';
import PageHeader from '@shared/page-header';
import { metaObject } from '@/config/site.config';
import CreateEditCategoryForm from "@shared/articles/categories/create-edit-category-form";

export const metadata = {
  ...metaObject('Modifier une catégorie d\'articles'),
};

interface EditArticleCategoryPageProps {
  params: {
    id: string;
  };
}

export default function EditArticleCategoryPage({ params }: EditArticleCategoryPageProps) {
  const pageHeader = {
    title: 'Modifier une catégorie d\'articles',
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
        name: 'Modifier',
      },
    ],
  };

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <CreateEditCategoryForm id={params.id} />
    </>
  );
}