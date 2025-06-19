'use client';

import { routes } from '@/config/routes';
import PageHeader from '@/components/page-header';
import { Button } from 'rizzui';
import { PiPlusBold } from 'react-icons/pi';
import Link from 'next/link';
import CardTypeList from './card-type-list';

export default function CardTypesPage() {
  return (
    <>
      <PageHeader 
        title="Types de cartes" 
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
            name: 'Types',
          },
        ]}
        className="mb-6"
        action={
          <Link href={routes.cards.types.create}>
            <Button className="h-9 w-full sm:w-auto">
              <PiPlusBold className="mr-1 h-4 w-4" />
              Ajouter un type
            </Button>
          </Link>
        }
      />
      
      <CardTypeList />
    </>
  );
}