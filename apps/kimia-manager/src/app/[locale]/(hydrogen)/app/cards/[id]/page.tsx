'use client'

import { routes } from '@core/config/routes'
import { Button, ActionIcon } from 'rizzui'
import { PiArrowLeftBold, PiPencilSimpleBold, PiQrCodeBold } from 'react-icons/pi'
import Link from 'next/link'
import { useGetCardQuery } from '@core/services/cardQuery'
import { useParams } from 'next/navigation'
import CardDetails from '@shared/cards/card-details'
import PageHeader from '@shared/page-header'

export default function CardDetailsPage() {
    const { id } = useParams()
    const { data: card, isLoading } = useGetCardQuery(id as string)

    return (
        <>
            <PageHeader
                title={isLoading ? 'Chargement...' : `Carte: ${card?.name || ''}`}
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
                        name: 'Détails'
                    }
                ]}
                className="mb-6"
            >
                <div className="flex items-center gap-3">
                    <Link href={routes.cards.root}>
                        <Button className="h-9 w-full sm:w-auto" variant="outline">
                            <PiArrowLeftBold className="mr-1 h-4 w-4" />
                            Retour
                        </Button>
                    </Link>
                    {card && (
                        <>
                            <Link href={routes.cards.edit(id as string)}>
                                <Button className="h-9 w-full sm:w-auto" variant="outline">
                                    <PiPencilSimpleBold className="mr-1 h-4 w-4" />
                                    Modifier
                                </Button>
                            </Link>
                            <Link href={routes.cards.generate(id as string)}>
                                <Button className="h-9 w-full sm:w-auto" variant="solid">
                                    <PiQrCodeBold className="mr-1 h-4 w-4" />
                                    Générer QR Code
                                </Button>
                            </Link>
                        </>
                    )}
                </div>
            </PageHeader>

            <CardDetails id={id as string} />
        </>
    )
}