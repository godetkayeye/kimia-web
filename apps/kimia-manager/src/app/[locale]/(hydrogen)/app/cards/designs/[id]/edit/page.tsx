'use client'

import { routes } from '@core/config/routes'
import { Button } from 'rizzui'
import { PiArrowLeftBold } from 'react-icons/pi'
import Link from 'next/link'
import CardDesignForm from '../../card-design-form'
import { useParams } from 'next/navigation'
import PageHeader from '@shared/page-header'

export default function EditCardDesignPage() {
    const { id } = useParams()

    return (
        <>
            <PageHeader
                title="Modifier le design de carte"
                breadcrumb={[
                    {
                        href: routes.organizations.dashboard,
                        name: 'Accueil'
                    },
                    {
                        href: routes.cards.root,
                        name: 'Cartes'
                    },
                    {
                        href: routes.cards.designs.root,
                        name: 'Designs'
                    },
                    {
                        name: 'Modifier'
                    }
                ]}
                className="mb-6"
            >

                <Link href={routes.cards.designs.root}>
                    <Button className="h-9 w-full sm:w-auto" variant="outline">
                        <PiArrowLeftBold className="mr-1 h-4 w-4" />
                        Retour
                    </Button>
                </Link>
            </PageHeader>

            <CardDesignForm id={id as string} />
        </>
    )
}