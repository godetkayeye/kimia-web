'use client'

import { useGetCardQuery } from '@core/services/cardQuery'
import { Badge } from 'rizzui'
import { formatDate } from '@core/utils/format-date'
import Image from 'next/image'
import WidgetCard from '@/components/cards/widget-card'
import { CardStatusEnum } from '@core/types/card'

interface CardDetailsProps {
    id: string;
}

export default function CardDetails({ id }: CardDetailsProps) {
    const { data: card, isLoading } = useGetCardQuery(id)

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <WidgetCard className="lg:col-span-2">
                    <div className="animate-pulse">
                        <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    </div>
                </WidgetCard>
                <WidgetCard className="lg:col-span-1">
                    <div className="animate-pulse">
                        <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
                        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    </div>
                </WidgetCard>
            </div>
        )
    }

    if (!card) {
        return (
            <WidgetCard>
                <div className="text-center p-6">
                    <h3 className="text-lg font-medium text-gray-900">Carte non trouvée</h3>
                    <p className="mt-2 text-gray-500">La carte que vous recherchez n'existe pas ou a été supprimée.</p>
                </div>
            </WidgetCard>
        )
    }

    // Déterminer le statut et la couleur
    let statusColor = 'bg-gray-500'
    let statusLabel = 'Inconnu'

    switch (card.status) {
        case CardStatusEnum.ACTIVE:
            statusColor = 'bg-green-500'
            statusLabel = 'Active'
            break
        case CardStatusEnum.INACTIVE:
            statusColor = 'bg-gray-500'
            statusLabel = 'Inactive'
            break
        case CardStatusEnum.BLOCKED:
            statusColor = 'bg-red-500'
            statusLabel = 'Bloquée'
            break
        case CardStatusEnum.EXPIRED:
            statusColor = 'bg-orange-500'
            statusLabel = 'Expirée'
            break
        case CardStatusEnum.LOST:
            statusColor = 'bg-yellow-500'
            statusLabel = 'Perdue'
            break
    }

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <WidgetCard
                title="Informations de la carte"
                description="Détails et propriétés de la carte"
                className="lg:col-span-2"
            >
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                        <h4 className="text-sm font-medium text-gray-500">Nom</h4>
                        <p className="mt-1 text-base font-medium text-gray-900">{card.name}</p>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium text-gray-500">Numéro</h4>
                        <p className="mt-1 text-base font-medium text-gray-900">{card.number}</p>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium text-gray-500">Type</h4>
                        <p className="mt-1 text-base font-medium text-gray-900">{card.type?.name || 'Non défini'}</p>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium text-gray-500">Design</h4>
                        <p className="mt-1 text-base font-medium text-gray-900">{card.design?.name || 'Non défini'}</p>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium text-gray-500">Statut</h4>
                        <Badge
                            variant="flat"
                            className={`${statusColor} text-white mt-1`}
                        >
                            {statusLabel}
                        </Badge>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium text-gray-500">Date d'expiration</h4>
                        <p className="mt-1 text-base font-medium text-gray-900">
                            {card.expiryDate ? formatDate(card.expiryDate) : 'Non définie'}
                        </p>
                    </div>

                    <div className="col-span-full">
                        <h4 className="text-sm font-medium text-gray-500">Description</h4>
                        <p className="mt-1 text-base text-gray-900">{card.description || 'Aucune description'}</p>
                    </div>
                </div>
            </WidgetCard>

            <WidgetCard
                title="Aperçu de la carte"
                description="Visualisation du design de la carte"
                className="lg:col-span-1"
            >
                <div className="mt-6 flex flex-col items-center">
                    {card.design?.previewUrl ? (
                        <div className="relative w-full aspect-[85/54] rounded-lg overflow-hidden shadow-sm border">
                            <Image
                                src={card.design.previewUrl}
                                alt={`Design de la carte ${card.name}`}
                                fill
                                className="object-cover"
                            />
                        </div>
                    ) : (
                        <div
                            className="w-full aspect-[85/54] rounded-lg bg-gray-100 flex items-center justify-center border">
                            <p className="text-gray-500 text-sm">Aperçu non disponible</p>
                        </div>
                    )}

                    <div className="mt-4 text-center">
                        <p className="text-sm text-gray-500">
                            {card.design?.name || 'Design non défini'}
                        </p>
                    </div>
                </div>
            </WidgetCard>

            {/* Section pour les informations supplémentaires comme l'historique, les accès, etc. */}
            <WidgetCard
                title="Historique d'utilisation"
                description="Dernières utilisations de la carte"
                className="lg:col-span-full"
            >
                <div className="mt-6">
                    {/* Ici, vous pourriez ajouter un tableau d'historique ou d'autres informations */}
                    <p className="text-gray-500 text-center p-4">
                        L'historique d'utilisation n'est pas encore disponible.
                    </p>
                </div>
            </WidgetCard>
        </div>
    )
}