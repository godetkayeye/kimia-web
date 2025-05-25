import { routes } from '@core/config/routes';
import PageHeader from '@/app/shared/page-header';
import { metaObject } from '@/config/site.config';
import CategoryDetails from '@/app/shared/articles/categories/details';

export const metadata = {
  ...metaObject('Détails de la catégorie d\'articles'),
};

interface ArticleCategoryDetailsPageProps {
  params: {
    id: string;
  };
}

export default function ArticleCategoryDetailsPage({ params }: ArticleCategoryDetailsPageProps) {
  const pageHeader = {
    title: 'Détails de la catégorie d\'articles',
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
        name: 'Détails',
      },
    ],
  };

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <CategoryDetails id={params.id} />
    </>
  );
}