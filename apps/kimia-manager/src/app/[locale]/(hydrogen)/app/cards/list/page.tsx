'use client';

import {routes} from '@core/config/routes';
import {Button} from 'rizzui';
import {PiPlusBold} from 'react-icons/pi';
import Link from 'next/link';
import PageHeader from "@shared/page-header";
import CardTable from '@shared/cards/list/table'
import HeaderActions from '@shared/cards/header-actions'

export default function CardsPage() {
    return (
        <>
            <PageHeader
                title="Gestion des cartes"
                breadcrumb={[
                    {
                        href: routes.organizations.dashboard,
                        name: 'Accueil',
                    },
                    {
                        name: 'Cartes',
                    },
                ]}
            >
                <HeaderActions create />
            </PageHeader>

            <CardTable/>
        </>
    );
}