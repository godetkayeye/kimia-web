'use client';

import React, {useState, useRef, useEffect} from 'react';
import {Controller, useFormContext} from 'react-hook-form';
import {Title, Text, Button, Switch, Select} from 'rizzui';
import {PiArrowsClockwise, PiCamera, PiCameraSlash} from 'react-icons/pi';
import {useTranslations} from 'next-intl';
import cn from "@core/utils/class-names";
import FormGroup from "@shared/form-group";
import {LuCamera, LuNfc} from "react-icons/lu";

interface WebcamSettingsProps {
    className?: string;
}

export default function WebcamSettings({className}: WebcamSettingsProps) {
    const t = useTranslations();
    const { control, watch, setValue } = useFormContext();
    const [availableCameras, setAvailableCameras] = useState<MediaDeviceInfo[]>([]);
    const [isCameraActive, setIsCameraActive] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);

    const webcamEnabled = watch('webcam.enabled');
    const selectedCamera = watch('webcam.selectedCamera');

    // Fonction pour récupérer la liste des caméras disponibles
    const getAvailableCameras = async () => {
        try {
            // Vérifier si l'API MediaDevices est disponible
            if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
                console.error("L'API MediaDevices n'est pas prise en charge par ce navigateur.");
                return;
            }

            // Demander l'autorisation d'accès à la caméra
            await navigator.mediaDevices.getUserMedia({video: true});

            // Récupérer la liste des appareils
            const devices = await navigator.mediaDevices.enumerateDevices();
            const videoDevices = devices.filter(device => device.kind === 'videoinput');

            setAvailableCameras(videoDevices);

            // Sélectionner la première caméra par défaut si disponible
            if (videoDevices.length > 0 && !selectedCamera) {
                setValue('webcam.selectedCamera', videoDevices[0].deviceId);
            }
        } catch (error) {
            console.error('Erreur lors de la récupération des caméras:', error);
        }
    };

    // Fonction pour activer/désactiver la caméra
    const toggleCamera = async () => {
        if (isCameraActive) {
            // Arrêter la caméra
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
                streamRef.current = null;
            }
            setIsCameraActive(false);
        } else {
            // Activer la caméra
            try {
                if (!selectedCamera) {
                    alert(t('organization.settings.devices.webcam.select-camera'));
                    return;
                }

                const stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        deviceId: {exact: selectedCamera}
                    }
                });

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }

                streamRef.current = stream;
                setIsCameraActive(true);
            } catch (error) {
                console.error('Erreur lors de l\'activation de la caméra:', error);
                alert(t('organization.settings.devices.webcam.error'));
            }
        }
    };

    // Charger les caméras disponibles au chargement du composant
    useEffect(() => {
        if (webcamEnabled) {
            getAvailableCameras();
        }

        // Nettoyer le stream de la caméra lors du démontage du composant
        return () => {
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }
        };
    }, [webcamEnabled]);

    return (
        <FormGroup
            title={t('organization.settings.devices.webcam.title')}
            description={t('organization.settings.devices.webcam.details')}
            className={cn(className)}
        >
            <div
                className="flex col-span-full rounded-lg border border-muted p-6"
            >
                <div className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center overflow-hidden">
                    <LuCamera className="h-5 w-5 text-gray-500"/>
                </div>
                <div className="flex flex-grow flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <Title
                            as="h3"
                            className="mb-1 text-base font-semibold"
                        >
                            {t('organization.settings.devices.webcam.enable')}
                        </Title>
                        <Text className="text-sm text-gray-500 transition-colors">
                            {t('organization.settings.devices.webcam.enable-description')}
                        </Text>
                    </div>
                    <div className="mt-4 sm:mt-0">
                        <Controller
                            name="webcam.enabled"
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
                </div>
            </div>

            {webcamEnabled && (
                <>
                    <div className="mb-4">
                        <label
                            className="block mb-2 font-medium">{t('organization.settings.devices.webcam.select')}</label>
                        <Controller
                            name="webcam.selectedCamera"
                            control={control}
                            render={({field}) => (
                                <Select
                                    options={availableCameras.map(camera => ({
                                        label: camera.label || `Camera ${camera.deviceId.substring(0, 5)}...`,
                                        value: camera.deviceId
                                    }))}
                                    value={field.value}
                                    onChange={field.onChange}
                                    placeholder={t('organization.settings.devices.webcam.select-placeholder')}
                                    disabled={availableCameras.length === 0}
                                />
                            )}
                        />
                        {availableCameras.length === 0 && (
                            <Text className="text-sm text-red-500 mt-1">
                                {t('organization.settings.devices.webcam.no-cameras')}
                            </Text>
                        )}
                        <div className="mt-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={getAvailableCameras}
                                className="mr-2"
                            >
                                <PiArrowsClockwise
                                    className="mr-1"/> {t('organization.settings.devices.webcam.refresh')}
                            </Button>
                            <Button
                                color={isCameraActive ? "danger" : "primary"}
                                size="sm"
                                onClick={toggleCamera}
                                disabled={!selectedCamera}
                            >
                                {isCameraActive ? (
                                    <>
                                        <PiCameraSlash
                                            className="mr-1"/> {t('organization.settings.devices.webcam.stop')}
                                    </>
                                ) : (
                                    <>
                                        <PiCamera className="mr-1"/> {t('organization.settings.devices.webcam.start')}
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>

                    <div className="mb-4">
                        <div className="overflow-hidden border border-gray-200 rounded-lg">
                            <div className="relative bg-gray-100 aspect-video flex items-center justify-center">
                                {isCameraActive ? (
                                    <video
                                        ref={videoRef}
                                        autoPlay
                                        playsInline
                                        muted
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="text-center p-4">
                                        <PiCamera className="mx-auto text-4xl text-gray-400 mb-2"/>
                                        <Text>{t('organization.settings.devices.webcam.preview-placeholder')}</Text>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </FormGroup>
    )
}