'use client';

import React, {useEffect, useState} from 'react';
import {useFormContext, Controller} from 'react-hook-form';
import {Title, Text, Button, Input, Switch, Alert, Textarea, Select} from 'rizzui';
import {useTranslations} from 'next-intl';
import NFCReader from '@/components/NFCReader/NFCReader';
import HorizontalFormBlockWrapper from '@/app/shared/organization/settings/horiozontal-block';
import cn from '@core/utils/class-names';
import FormGroup from "@shared/form-group";
import {
    PiArrowsClockwiseBold,
    PiBookOpenTextBold, PiCheckCircleBold,
    PiInfoBold,
    PiMagnifyingGlassBold, PiPencilBold,
    PiQrCodeBold, PiWrenchBold, PiXCircleBold
} from "react-icons/pi";
import {LuNfc} from "react-icons/lu";
import {
    useDiagnoseCardMutation,
    useGetLastNFCCardQuery,
    useGetNFCReadersQuery,
    useLazyReadMultiBlockNFCCardQuery,
    useLazyReadNFCCardQuery,
    useLazyReconstructCardDataQuery,
    useWriteMultiBlockNFCCardMutation,
    useWriteNFCCardMutation
} from "@core/services/nfcQuery";

interface NFCSettingsProps {
    className?: string;
}

export default function NFCSettings({className}: NFCSettingsProps) {
    const t = useTranslations();
    const {control, register, watch, setValue, formState: {errors}} = useFormContext();

    const nfcEnabled = watch('nfc.enabled');
    const nfcServerUrl = watch('nfc.serverUrl');
    // États
    const [selectedReader, setSelectedReader] = useState<string | null>(null);
    const [writeData, setWriteData] = useState('');
    const [blockNumber, setBlockNumber] = useState(4);
    const [customKey, setCustomKey] = useState();
    const [numBlocks, setNumBlocks] = useState(10);
    const [fastMode, setFastMode] = useState(true);
    const [selectedAction, setSelectedAction] = useState<string>('');

    // Remplaçons les multiples états de résultats par un seul état
    const [actionResult, setActionResult] = useState<{
        type: string | null;
        data: any | null;
        error: any | null;
        loading: boolean;
    }>({
        type: null,
        data: null,
        error: null,
        loading: false
    });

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

    const [
        readMultiBlockCard,
        {data: readMultiResult, isLoading: readMultiLoading}
    ] = useLazyReadMultiBlockNFCCardQuery();

    const [
        readCard,
        {data: readResult, isLoading: readLoading}
    ] = useLazyReadNFCCardQuery();

    const [
        reconstructCardData,
        {data: reconstructResult, isLoading: reconstructLoading}
    ] = useLazyReconstructCardDataQuery();

    const [
        diagnoseCard,
        {data: diagnoseResult, isLoading: diagnoseLoading}
    ] = useDiagnoseCardMutation();

    const [
        writeCard,
        {isLoading: writeLoading, isSuccess: writeSuccess, error: writeError}
    ] = useWriteNFCCardMutation();

    const [
        writeMultiBlockCard,
        {isLoading: writeMultiLoading, isSuccess: writeMultiSuccess, error: writeMultiError}
    ] = useWriteMultiBlockNFCCardMutation();

    // Effet pour sélectionner automatiquement le premier lecteur disponible
    useEffect(() => {
        if (readers.length > 0 && !selectedReader) {
            const firstReader = readers[0].name;
            setSelectedReader(firstReader);
            
            // Mettre à jour également la valeur dans le formulaire
            const nfcSelectedReader = watch('nfc.selectedReader');
            if (!nfcSelectedReader) {
                // Utiliser setValue pour mettre à jour le champ du formulaire
                setValue('nfc.selectedReader', firstReader);
            }
        }
    }, [readers, selectedReader, setValue, watch]);

    // Fonction unique pour exécuter l'action sélectionnée
    const executeSelectedAction = async () => {
        if (!selectedAction) return;
        
        // Récupérer la valeur actuelle du lecteur depuis le formulaire
        const currentReader = watch('nfc.selectedReader') || selectedReader;
        
        // Vérifier si un lecteur est sélectionné pour les actions qui en ont besoin
        if (['readMulti', 'read', 'diagnose', 'write'].includes(selectedAction) && !currentReader) {
            alert('Veuillez sélectionner un lecteur');
            return;
        }
        
        // Vérifier si des données sont entrées pour l'écriture
        if (selectedAction === 'write' && !writeData) {
            alert('Veuillez entrer des données à écrire');
            return;
        }
        
        // Indiquer que l'action est en cours
        setActionResult({
            type: selectedAction,
            data: null,
            error: null,
            loading: true
        });
        
        try {
            let result;
            
            switch (selectedAction) {
                case 'readMulti':
                    result = await readMultiBlockCard({
                        readerName: currentReader,
                        startBlock: blockNumber,
                        numBlocks: numBlocks,
                        customKey: customKey || undefined
                    });
                    setActionResult({
                        type: 'readMulti',
                        data: result.data,
                        error: null,
                        loading: false
                    });
                    break;
                    
                case 'read':
                    result = await readCard({
                        readerName: currentReader,
                        fastMode: fastMode,
                        customKey: customKey || undefined
                    });
                    setActionResult({
                        type: 'read',
                        data: result.data,
                        error: null,
                        loading: false
                    });
                    break;
                    
                case 'reconstruct':
                    result = await reconstructCardData();
                    setActionResult({
                        type: 'reconstruct',
                        data: result.data,
                        error: null,
                        loading: false
                    });
                    break;
                    
                case 'diagnose':
                    result = await diagnoseCard(currentReader);
                    setActionResult({
                        type: 'diagnose',
                        data: result.data,
                        error: null,
                        loading: false
                    });
                    break;
                    
                case 'write':
                    try {
                        if (writeData.length > 16) {
                            await writeMultiBlockCard({
                                readerName: currentReader,
                                startBlock: blockNumber,
                                data: writeData,
                                customKey: customKey || undefined
                            });
                        } else {
                            await writeCard({
                                readerName: currentReader,
                                blockNumber: blockNumber,
                                data: writeData,
                                customKey: customKey || undefined
                            });
                        }
                        setActionResult({
                            type: 'write',
                            data: { success: true },
                            error: null,
                            loading: false
                        });
                    } catch (error) {
                        setActionResult({
                            type: 'write',
                            data: null,
                            error,
                            loading: false
                        });
                    }
                    break;
            }
        } catch (error) {
            setActionResult({
                type: selectedAction,
                data: null,
                error,
                loading: false
            });
        }
    };

    // Fonction pour tester la connexion au serveur NFC
    const testNFCConnection = async () => {
        try {
            // Ici, vous implémenteriez l'appel API pour tester la connexion
            alert('Connexion réussie au serveur NFC');
        } catch (error) {
            alert('Impossible de se connecter au serveur NFC');
            console.error('Erreur de connexion:', error);
        }
    };

    return (
        <FormGroup
            title={t("organization.settings.devices.nfcReader.title")}
            description={t("organization.settings.devices.nfcReader.details")}
            className={cn(className)}
        >
            <div
                className="flex col-span-full rounded-lg border border-muted p-6"
            >
                <div className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center overflow-hidden">
                    <LuNfc className="h-5 w-5 text-gray-500"/>
                </div>
                <div className="flex flex-grow flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <Title
                            as="h3"
                            className="mb-1 text-base font-semibold"
                        >
                            {t('organization.settings.devices.nfcReader.title')}
                        </Title>
                        <Text className="text-sm text-gray-500 transition-colors">
                            {t('organization.settings.devices.nfcReader.description')}
                        </Text>
                    </div>
                </div>
                <Controller
                    name="nfc.enabled"
                    control={control}
                    render={({field}) => (
                        <Switch
                            checked={field.value}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                        />
                    )}
                />
            </div>

            <div className="col-span-full">
                <label className="block mb-2 font-medium">{t('text-nfc-server-url')}</label>
                <div className="flex gap-3">
                    <Input
                        type="text"
                        {...register('nfc.serverUrl')}
                        placeholder="http://localhost:3002"
                        className="flex-grow"
                        disabled={!nfcEnabled}
                        error={errors?.nfc?.serverUrl?.message}
                    />
                    <Button
                        variant="outline"
                        onClick={testNFCConnection}
                        disabled={!nfcEnabled || !nfcServerUrl}
                    >
                        {t('text-test')}
                    </Button>
                </div>
                <Text className="text-sm text-gray-500 mt-1">
                    {t('text-nfc-server-url-description')}
                </Text>
            </div>

            <div className="col-span-full">
                <Input
                    type="text"
                    label={t('organization.settings.devices.nfcReader.webhookUrl')}
                    helperText={t('organization.settings.devices.nfcReader.webhookUrlHelp')}
                    {...register('nfc.webhookUrl')}
                    placeholder="https://votre-serveur.com/api/nfc-callback"
                    disabled={!nfcEnabled}
                    error={errors?.nfc?.webhookUrl?.message}
                />
            </div>

            {nfcEnabled && (
                <>
                    <div className="col-span-full">
                        <Text className="text-sm text-gray-500 mt-1">
                            {t('organization.settings.devices.nfcReader.webhookUrlHelp')}
                        </Text>
                    </div>
                    <div className="col-span-full flex gap-4">
                        <Controller
                            name="nfc.selectedReader"
                            control={control}
                            render={({field}) => (
                                <Select
                                    options={readers.map(reader => ({
                                        label: reader.name,
                                        value: reader.name
                                    }))}
                                    value={field.value}
                                    onChange={(option) => {
                                        // Mettre à jour à la fois l'état du formulaire et l'état local
                                        field.onChange(option.value);
                                        setSelectedReader(option.value);
                                    }}
                                    placeholder="Sélectionner un lecteur"
                                    disabled={readersLoading || readers.length === 0}
                                    getOptionValue={(option) => option.value}
                                    displayValue={(selected) =>
                                        readers.find(reader => reader.name === selected)?.name || ''
                                    }
                                />
                            )}
                        />
                        <Button
                            variant="outline"
                            onClick={() => refetchReaders()}
                            disabled={readersLoading}
                            className="gap-2"
                        >
                            <PiArrowsClockwiseBold/> Rafraîchir
                        </Button>
                    </div>

                    {readers.length === 0 && !readersLoading && (
                        <Alert
                            color="warning"
                        >
                            Aucun lecteur NFC disponible. Veuillez connecter un lecteur compatible.
                        </Alert>
                    )}

                    {/* Onglets pour la lecture et l'écriture */}

                    <div className="col-span-full flex gap-4">
                        <Input
                            type="number"
                            label="Bloc de départ"
                            min={4}
                            max={63}
                            value={blockNumber}
                            className={"w-full"}
                            onChange={(e) => setBlockNumber(parseInt(e.target.value))}
                        />

                        <Input
                            type="number"
                            label="Nombre de blocs"
                            min={1}
                            max={20}
                            value={numBlocks}
                            className={"w-full"}
                            onChange={(e) => setNumBlocks(parseInt(e.target.value))}
                        />

                        <Input
                            type="text"
                            label="Clé personnalisée (optionnel)"
                            value={customKey}
                            className={"w-full"}
                            onChange={(e) => setCustomKey(e.target.value)}
                            placeholder="FFFFFFFFFFFF"
                        />
                    </div>

                    <Controller
                        name="nfc.fastMode"
                        control={control}
                        render={({field}) => (
                            <Switch
                                label="Mode rapide"
                                checked={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                className={"col-span-full"}
                            />
                        )}
                    />

                    <div className="col-span-full flex gap-4">
                        <Select
                            options={[
                                { label: 'Lire des blocs spécifiques', value: 'readMulti' },
                                { label: 'Lire la carte complète', value: 'read' },
                                { label: 'Reconstruire le texte', value: 'reconstruct' },
                                { label: 'Diagnostiquer la carte', value: 'diagnose' },
                                { label: 'Écrire sur la carte', value: 'write' }
                            ]}
                            placeholder="Sélectionner une action"
                            className="flex-grow"
                            onChange={(option: any) => {
                                // Réinitialiser le résultat et définir la nouvelle action
                                setActionResult({ type: null, data: null, error: null, loading: false });
                                setSelectedAction(option.value);
                            }}
                            value={selectedAction}
                        />
                        
                        <Button
                            variant="solid"
                            onClick={executeSelectedAction}
                            disabled={
                                !selectedAction || 
                                actionResult.loading ||
                                (selectedAction === 'readMulti' && !selectedReader) ||
                                (selectedAction === 'read' && !selectedReader) ||
                                (selectedAction === 'diagnose' && !selectedReader) ||
                                (selectedAction === 'write' && (!selectedReader || !writeData))
                            }
                            className="action-button"
                        >
                            {actionResult.loading ? 'En cours...' : 'Exécuter'}
                        </Button>
                    </div>

                    {/* Afficher le textarea uniquement si l'action d'écriture est sélectionnée */}
                    {selectedAction === 'write' && (
                        <Textarea
                            label="Données à écrire"
                            value={writeData}
                            onChange={(e) => setWriteData(e.target.value)}
                            rows={4}
                            className={"col-span-full"}
                            placeholder="Entrez le texte à écrire sur la carte"
                            helperText={writeData.length > 16
                                ? `Le texte sera écrit sur plusieurs blocs (${Math.ceil(writeData.length / 16)} blocs)`
                                : 'Le texte sera écrit sur un seul bloc'}
                        />
                    )}
                </>
            )}

            {!nfcEnabled && (
                <div className="col-span-full">
                    <Alert
                        color="warning"
                    >
                        <Text className="text-sm">
                            {t('organization.settings.nfc.reader-disabled')}
                        </Text>
                    </Alert>
                </div>
            )}

            <div className="col-span-full mt-6 border rounded-lg p-4 bg-gray-50">
                <h3 className="text-lg font-medium mb-4">Résultats</h3>
                
                {actionResult.loading && (
                    <div className="text-center p-4">
                        <div className="animate-pulse">Chargement des résultats...</div>
                    </div>
                )}
                
                {!actionResult.loading && actionResult.error && (
                    <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-center">
                            <PiXCircleBold className="text-red-500 mr-2 text-xl" />
                            <p className="font-medium">Erreur</p>
                        </div>
                        <div className="mt-2 text-sm">
                            {actionResult.error?.data?.error || "Une erreur s'est produite lors de l'exécution de l'action."}
                        </div>
                    </div>
                )}
                
                {!actionResult.loading && !actionResult.error && actionResult.data && (
                    <>
                        {/* Résultats de lecture multi-blocs */}
                        {actionResult.type === 'readMulti' && (
                            <div className="mb-6">
                                <h4 className="font-medium mb-2">Lecture de blocs spécifiques</h4>
                                {actionResult.data.text ? (
                                    <div className="mb-3">
                                        <p className="font-medium">Texte:</p>
                                        <div className="bg-white p-3 rounded border mt-1 font-mono text-sm">
                                            {actionResult.data.text}
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-gray-500">Aucun texte trouvé dans les blocs lus.</p>
                                )}

                                {actionResult.data.blocks && (
                                    <div className="mt-3">
                                        <p className="font-medium mb-1">Blocs:</p>
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                                            {Object.entries(actionResult.data.blocks).map(([blockNum, blockData]: [string, any]) => (
                                                <div key={blockNum} className="bg-white p-2 rounded border">
                                                    <p className="font-medium">Bloc {blockNum}</p>
                                                    <div className="text-xs mt-1">
                                                        <div>Hex: {blockData.hex}</div>
                                                        <div>Texte: {blockData.text}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Résultats de lecture complète */}
                        {actionResult.type === 'read' && (
                            <div className="mb-6">
                                <h4 className="font-medium mb-2">Lecture complète</h4>
                                <div className="bg-white p-3 rounded border">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                        <div><strong>UID:</strong> {actionResult.data.uid}</div>
                                        {actionResult.data.type && <div><strong>Type:</strong> {actionResult.data.type}</div>}
                                        {actionResult.data.fast_mode !== undefined && (
                                            <div><strong>Mode:</strong> {actionResult.data.fast_mode ? 'Rapide' : 'Complet'}</div>
                                        )}
                                    </div>

                                    {actionResult.data.data && (
                                        <div className="mt-3">
                                            <p className="font-medium">Données:</p>
                                            <pre className="bg-gray-50 p-2 rounded mt-1 text-xs overflow-auto max-h-60">
                                                {JSON.stringify(actionResult.data.data, null, 2)}
                                            </pre>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Résultats de reconstruction */}
                        {actionResult.type === 'reconstruct' && (
                            <div className="mb-6">
                                <h4 className="font-medium mb-2">Texte reconstruit</h4>
                                <div className="bg-white p-3 rounded border">
                                    <div><strong>UID:</strong> {actionResult.data.uid}</div>
                                    <div className="mt-2">
                                        <p className="font-medium">Texte reconstruit:</p>
                                        <div className="bg-gray-50 p-2 rounded mt-1 font-mono">
                                            {actionResult.data.reconstructed_text}
                                        </div>
                                    </div>

                                    {actionResult.data.blocks && (
                                        <div className="mt-3">
                                            <p className="font-medium mb-1">Blocs utilisés:</p>
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                                                {Object.entries(actionResult.data.blocks).map(([blockNum, text]: [string, any]) => (
                                                    <div key={blockNum} className="bg-gray-50 p-2 rounded text-sm">
                                                        <strong>Bloc {blockNum}:</strong> {text}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Résultats de diagnostic */}
                        {actionResult.type === 'diagnose' && (
                            <div className="mb-6">
                                <h4 className="font-medium mb-2">Diagnostic de carte</h4>
                                <div className="bg-white p-3 rounded border">
                                    {actionResult.data.card && (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                            <div><strong>UID:</strong> {actionResult.data.card.uid}</div>
                                            <div><strong>Type:</strong> {actionResult.data.card.type}</div>
                                        </div>
                                    )}

                                    {actionResult.data.sectors && (
                                        <div className="mt-3">
                                            <p className="font-medium mb-1">Secteurs accessibles:</p>
                                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                                                {Object.entries(actionResult.data.sectors).map(([sectorNum, sectorData]: [string, any]) => (
                                                    <div 
                                                        key={sectorNum} 
                                                        className={`p-2 rounded text-sm ${sectorData.accessible ? 'bg-green-50 border-green-200 border' : 'bg-red-50 border-red-200 border'}`}
                                                    >
                                                        <div className="font-medium">Secteur {sectorNum}</div>
                                                        {sectorData.accessible && (
                                                            <div className="text-xs mt-1">
                                                                Clé: {sectorData.key_a || sectorData.key_b || 'Inconnue'}
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {actionResult.data.recommendations && (
                                        <div className="mt-3">
                                            <p className="font-medium mb-1">Recommandations:</p>
                                            <ul className="list-disc pl-5 text-sm">
                                                {Array.isArray(actionResult.data.recommendations) ? 
                                                    actionResult.data.recommendations.map((rec: string, index: number) => (
                                                        <li key={index}>{rec}</li>
                                                    )) : 
                                                    <li>{actionResult.data.recommendations}</li>
                                                }
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Résultats d'écriture */}
                        {actionResult.type === 'write' && actionResult.data?.success && (
                            <div className="mb-6 p-3 bg-green-50 border border-green-200 rounded-lg">
                                <div className="flex items-center">
                                    <PiCheckCircleBold className="text-green-500 mr-2 text-xl" />
                                    <p className="font-medium">Écriture réussie</p>
                                </div>
                                <p className="mt-2 text-sm">Les données ont été écrites avec succès sur la carte.</p>
                            </div>
                        )}
                    </>
                )}
                
                {!actionResult.loading && !actionResult.type && !actionResult.data && !actionResult.error && (
                    <div className="text-center text-gray-500 p-4">
                        Sélectionnez une action et cliquez sur "Exécuter" pour voir les résultats ici.
                    </div>
                )}
            </div>
        </FormGroup>
    );
}
