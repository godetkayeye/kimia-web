'use client'

import { routes } from '@core/config/routes'
import { Button, Select } from 'rizzui'
import { PiArrowLeftBold, PiDownloadBold } from 'react-icons/pi'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useGetCardQuery, useGenerateCardMutation } from '@core/services/cardQuery'
import { useState } from 'react'
import toast from 'react-hot-toast'
import PageHeader from '@shared/page-header'

export default function GenerateCardPage() {
    const { id } = useParams()
    const { data: card, isLoading } = useGetCardQuery(id as string)
    const [generateCard, { isLoading: isGenerating }] = useGenerateCardMutation()

    const [format, setFormat] = useState('PDF')
    const [distinct, setDistinct] = useState(false)
    const [download, setDownload] = useState(true)
    const [generatedUrl, setGeneratedUrl] = useState<string | null>(null)

    const handleGenerate = async () => {
        try {
            const result = await generateCard({
                card: `/api/cards/${id}`,
                format,
                distinct,
                download
            }).unwrap()

            if (result.url) {
                setGeneratedUrl(result.url)
                if (download) {
                    window.open(result.url, '_blank')
                }
                toast.success('Carte générée avec succès')
            }
        } catch (error) {
            toast.error('Erreur lors de la génération de la carte')
            console.error('Error generating card:', error)
        }
    }

    return (
        <>
            <PageHeader
                title={isLoading ? 'Chargement...' : `Générer: ${card?.name || ''}`}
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
                        href: routes.cards.view(id as string),
                        name: 'Détails'
                    },
                    {
                        name: 'Générer'
                    }
                ]}
                className="mb-6"
            >
                <Link href={routes.cards.view(id as string)}>
                    <Button className="h-9 w-full sm:w-auto" variant="outline">
                        <PiArrowLeftBold className="mr-1 h-4 w-4" />
                        Retour
                    </Button>
                </Link>
            </PageHeader>


        </>
    )
}