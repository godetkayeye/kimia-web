import { routes } from '@core/config/routes';
import PageHeader from '@shared/page-header';
import { metaObject } from '@/config/site.config';
import CreateEditArticle from '@shared/articles/create-edit';

export const metadata = {
  ...metaObject('Modifier un article'),
};

interface EditArticlePageProps {
  params: {
    id: string;
  };
}

export default function EditArticlePage({ params }: EditArticlePageProps) {
  const pageHeader = {
    title: 'Modifier un article',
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
        name: 'Modifier',
      },
    ],
  };

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <CreateEditArticle id={params.id} />
    </>
  );
}