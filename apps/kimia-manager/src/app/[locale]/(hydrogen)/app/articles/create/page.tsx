import { routes } from '@core/config/routes';
import PageHeader from '@shared/page-header';
import { metaObject } from '@/config/site.config';
import CreateEditArticle from "@shared/articles/create-edit";

export const metadata = {
  ...metaObject('Créer un article'),
};

export default function CreateArticlePage() {
  const pageHeader = {
    title: 'Créer un article',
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
        name: 'Créer',
      },
    ],
  };

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <CreateEditArticle />
    </>
  );
}