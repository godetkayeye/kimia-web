'use client';

import React, { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslations } from 'next-intl';
import { useLayout } from '@/layouts/use-layout';
import WebcamSettings from '@/app/shared/organization/settings/devices-settings/webcam-settings';
import NFCSettings from '@/app/shared/organization/settings/devices-settings/nfc-settings';
import FormFooter from '@core/components/form-footer';
import { toast } from 'react-hot-toast';
import { Text } from 'rizzui';
import { Element } from 'react-scroll';
import FormNav, {formParts} from "@shared/organization/settings/devices-settings/form-nav";

// Schéma de validation pour le formulaire complet
const devicesSettingsSchema = z.object({
  webcam: z.object({
    enabled: z.boolean().default(false),
    selectedCamera: z.string().optional(),
  }),
  nfc: z.object({
    enabled: z.boolean().default(true),
    serverUrl: z.string().min(1, 'L\'URL du serveur NFC est requise'),
    webhookUrl: z.string().optional(),
  })
});

// Type pour les données du formulaire
type DevicesSettingsInput = z.infer<typeof devicesSettingsSchema>;

export default function DevicesSettingsView() {
  const t = useTranslations();
  const [isSaving, setIsSaving] = useState(false);

  // Initialiser le formulaire avec react-hook-form
  const methods = useForm<DevicesSettingsInput>({
    resolver: zodResolver(devicesSettingsSchema),
    defaultValues: {
      webcam: {
        enabled: false,
        selectedCamera: '',
      },
      nfc: {
        enabled: true,
        serverUrl: 'http://localhost:3002',
        webhookUrl: '',
      }
    }
  });

  // Fonction pour sauvegarder la configuration
  const onSubmit = async (data: DevicesSettingsInput) => {
    setIsSaving(true);
    try {
      // Ici, vous implémenteriez l'appel API pour sauvegarder la configuration
      console.log('Saving devices settings:', data);
      
      // Simuler un délai pour l'exemple
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success(
        <Text as="b">{t('organization.settings.devices.save-success')}</Text>
      );
    } catch (error: any) {
      console.error('Erreur de sauvegarde:', error);
      toast.error(
        <Text as="b">{t('organization.settings.devices.save-error')}: {error.message || t('common.unknownError')}</Text>
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="@container">
      <FormProvider {...methods}>
        <form 
          onSubmit={methods.handleSubmit(onSubmit)}
          className="relative z-[19] [&_label.block>span]:font-medium"
        >
          <FormNav />
          
          <div className="mb-10">
            <Element name={formParts.webcam} className="pt-10">
              <WebcamSettings />
            </Element>
            
            <Element name={formParts.nfc} className="pt-10">
              <NFCSettings />
            </Element>
          </div>

          <FormFooter
            isLoading={isSaving}
            submitBtnText={t('organization.settings.devices.save')}
          />
        </form>
      </FormProvider>
    </div>
  );
}