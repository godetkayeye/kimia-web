'use client';

import { routes } from '@/config/routes';
import PageHeader from '@/components/page-header';
import { Button } from 'rizzui';
import { PiArrowLeftBold } from 'react-icons/pi';
import Link from 'next/link';
import CardDesignForm from '../card-design-form';

export default function CreateCardDesignPage() {
  return (
    <>
      <PageHeader 
        title="Créer un design de carte" 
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
            href: routes.cards.designs.root,
            name: 'Designs',
          },
          {
            name: 'Créer',
          },
        ]}
        className="mb-6"
        action={
          <Link href={routes.cards.designs.root}>
            <Button className="h-9 w-full sm:w-auto" variant="outline">
              <PiArrowLeftBold className="mr-1 h-4 w-4" />
              Retour
            </Button>
          </Link>
        }
      />
      
      <CardDesignForm />
    </>
  );
}