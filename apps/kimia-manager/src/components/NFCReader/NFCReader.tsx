'use client';

import React, { useState, useEffect } from 'react';
import { Alert, Button } from 'rizzui';
import { PiArrowsClockwiseBold, PiCheckCircleBold, PiInfoBold } from 'react-icons/pi';
import { useGetNFCReadersQuery, useGetLastNFCCardQuery } from '@core/services/nfcQuery';
import './NFCReader.css';

interface NFCReaderProps {
    onCardDetected?: (card: any) => void;
    showDetails?: boolean;
}

/**
 * Composant simplifié pour la lecture NFC
 * Attend les scans de cartes émis par le webhook
 */
const NFCReader: React.FC<NFCReaderProps> = ({
    onCardDetected,
    showDetails = true
}) => {
    // États
    const [selectedReader, setSelectedReader] = useState<string | null>(null);

    // Requêtes RTK Query
    const {
        data: readers = [],
        isLoading: readersLoading,
        refetch: refetchReaders
    } = useGetNFCReadersQuery();

    const {
        data: lastCard,
        isLoading: lastCardLoading,
        refetch: refetchLastCard
    } = useGetLastNFCCardQuery();

    // Effet pour notifier le parent lorsqu'une carte est détectée
    useEffect(() => {
        if (lastCard && onCardDetected) {
            onCardDetected(lastCard);
        }
    }, [lastCard, onCardDetected]);

    // Effet pour sélectionner automatiquement le premier lecteur disponible
    useEffect(() => {
        if (readers.length > 0 && !selectedReader) {
            setSelectedReader(readers[0].name);
        }
    }, [readers, selectedReader]);

    // Fonction pour rafraîchir manuellement les données de la dernière carte
    const handleRefreshCard = () => {
        refetchLastCard();
    };

    // Rendu du composant
    return (
        <div className="border rounded-lg shadow-sm bg-white p-5">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium">Lecteur NFC</h3>
                <div className="flex space-x-2">
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => refetchReaders()}
                        disabled={readersLoading}
                    >
                        <PiArrowsClockwiseBold className="mr-1"/> Rafraîchir lecteurs
                    </Button>
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={handleRefreshCard}
                        disabled={lastCardLoading}
                    >
                        <PiInfoBold className="mr-1"/> Dernière carte
                    </Button>
                </div>
            </div>

            {/* Sélection du lecteur */}
            <div className="mb-4">
                <select
                    className="w-full p-2 border rounded"
                    value={selectedReader || ''}
                    onChange={(e) => setSelectedReader(e.target.value)}
                    disabled={readersLoading || readers.length === 0}
                >
                    <option value="" disabled>Sélectionner un lecteur</option>
                    {readers.map((reader: any) => (
                        <option key={reader.name} value={reader.name}>
                            {reader.name}
                        </option>
                    ))}
                </select>
            </div>

            {readers.length === 0 && !readersLoading && (
                <Alert
                    color="warning"
                >
                    Aucun lecteur NFC disponible. Veuillez connecter un lecteur compatible.
                </Alert>
            )}

            {selectedReader && (
                <Alert
                    color="info"
                    className="mb-4"
                >
                    Lecteur actif: <strong>{selectedReader}</strong>. En attente de scan de carte...
                </Alert>
            )}

            {lastCardLoading && <div className="p-3 text-center text-gray-500">Chargement de la dernière carte...</div>}

            {lastCard && showDetails && (
                <div className="p-4 border rounded-lg bg-gray-50">
                    <div className="flex items-center mb-2">
                        <PiCheckCircleBold className="text-green-500 mr-2" />
                        <h4 className="font-medium">Dernière carte détectée</h4>
                    </div>
                    <div className="grid gap-2">
                        <p><strong>UID:</strong> {lastCard.uid}</p>
                        {lastCard.type && <p><strong>Type:</strong> {lastCard.type}</p>}
                        {lastCard.reader && <p><strong>Lecteur:</strong> {lastCard.reader}</p>}
                        <p><strong>Horodatage:</strong> {new Date(lastCard.timestamp).toLocaleString()}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NFCReader;