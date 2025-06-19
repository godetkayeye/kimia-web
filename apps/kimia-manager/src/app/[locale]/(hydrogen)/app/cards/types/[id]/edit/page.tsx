'use client';

import { routes } from '@/config/routes';
import PageHeader from '@/components/page-header';
import { Button } from 'rizzui';
import { PiArrowLeftBold } from 'react-icons/pi';
import Link from 'next/link';
import CardTypeForm from '../../card-type-form';
import { useParams } from 'next/navigation';

export default function EditCardTypePage() {
  const { id } = useParams();

  return (
    <>
      <PageHeader 
        title="Modifier le type de carte" 
        breadcrumb={[
          {
            href: routes.dashboard,
            name: 'Accueil',
          },
          {
            href: routes.cards.root,
            name: 'Cartes',
          },
          {
            href: routes.cards.types.root,
            name: 'Types',
          },
          {
            name: 'Modifier',
          },
        ]}
        className="mb-6"
        action={
          <Link href={routes.cards.types.root}>
            <Button className="h-9 w-full sm:w-auto" variant="outline">
              <PiArrowLeftBold className="mr-1 h-4 w-4" />
              Retour
            </Button>
          </Link>
        }
      />
      
      <CardTypeForm id={id as string} />
    </>
  );
}