'use client';

import { routes } from '@core/config/routes';
import PageHeader from '@shared//page-header';
import { Button } from 'rizzui';
import {PiArrowLeftBold} from 'react-icons/pi';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import CardForm from "@shared/cards/card-form";

export default function EditCardPage() {
  const { id } = useParams();

  return (
    <>
        <PageHeader
            title="Modifier la carte"
            breadcrumb={[
                {
                    href: routes.organizations.dashboard,
                    name: 'Accueil',
                },
                {
                    href: routes.cards.root,
                    name: 'Cartes',
                },
                {
                    href: routes.cards.view(id as string),
                    name: 'Détails',
                },
                {
                    name: 'Modifier',
                },
            ]}
            className="mb-6"
        >
            <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
                <Link
                    href={routes.cards.view(id as string)}
                    className="w-full @lg:w-auto"
                >
                    <Button as="span" className="w-full @lg:w-auto">
                        <PiArrowLeftBold className="me-1.5 h-[17px] w-[17px]"/>
                        Nouveau département
                    </Button>
                </Link>
            </div>
        </PageHeader>

        <CardForm id={id as string}/>
    </>
  );
}