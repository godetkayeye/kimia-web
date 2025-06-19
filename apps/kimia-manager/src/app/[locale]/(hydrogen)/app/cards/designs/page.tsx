'use client';

import {routes} from '@core/config/routes';
import {Button} from 'rizzui';
import {PiPlusBold} from 'react-icons/pi';
import Link from 'next/link';
import CardDesignList from './card-design-list';
import PageHeader from "@shared/page-header";

export default function CardDesignsPage() {
    return (
        <>
            <PageHeader
                title="Designs de cartes"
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
                        name: 'Designs',
                    },
                ]}
                className="mb-6"
            >
                <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
                    <Link href={routes.cards.designs.create}
                          className="w-full @lg:w-auto"
                    >
                        <Button as="span" className="w-full @lg:w-auto">
                            <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                            Ajouter un design
                        </Button>
                    </Link>
                </div>
            </PageHeader>

            <CardDesignList/>
        </>
    );
}