import { routes } from '@core/config/routes';
import PageHeader from '@shared/page-header';
import { metaObject } from '@/config/site.config';
import CreateEditCard from '@shared/cards/create-edit'

export const metadata = {
    ...metaObject('Ajouter une carte'),
};

export default function CreateCardPage() {
    const pageHeader = {
        title: 'Ajouter une carte',
        breadcrumb: [
            {
                href: routes.organizations.dashboard,
                name: 'Accueil',
            },
            {
                href: routes.cards.root,
                name: 'Cartes',
            },
            {
                name: 'Créer',
            },
        ],
    };

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      
      <CreateEditCard />
    </>
  );
}