'use client';

import React from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { routes } from '@core/config/routes';
import { createZoneSchema } from '@core/validators/create-zone.schema';
import { toast } from 'react-hot-toast';
import { useCreateZoneMutation, useUpdateZoneMutation } from '@core/services/zoneQuery';
import { LAYOUT_OPTIONS } from '@core/config/enums';
import { useLayout } from '@/layouts/use-layout';
import { Element } from 'react-scroll';
import cn from '@core/utils/class-names';
import FormNav, { formParts } from './form-nav';
import FormFooter from '@core/components/form-footer';
import GeneralInfo from './general-info';
import DeliverySettings from './delivery-settings';
import Geolocation from './geolocation';
import { ZoneTypeEnum } from '@core/types/zone';
import AddressInfo from './address-info';

export default function CreateEditZone({ 
  id, 
  item, 
  isModalView = false, 
  className 
}: {
  id?: string;
  isModalView?: boolean;
  item?: any;
  className?: string;
}) {
  const t = useTranslations();
  const router = useRouter();
  const { layout } = useLayout();
  const [createZone, { isLoading }] = useCreateZoneMutation();
  const [updateZone, { isLoading: isLoadingUpdate }] = useUpdateZoneMutation();

  const methods = useForm({
    resolver: zodResolver(createZoneSchema),
    defaultValues: {
      name: item?.name || '',
      description: item?.description || '',
      type: item?.type || ZoneTypeEnum.PHYSICAL,
      isActive: item?.isActive ?? true,
      parentZone: item?.parentZone || null,
      address: item?.address || null,
      keywords: item?.keywords || '',
      requiresAttendanceTracking: item?.requiresAttendanceTracking ?? false,
      deliveryZoneType: item?.deliveryZoneType || null,
      deliveryFeeMultiplier: item?.deliveryFeeMultiplier || 1,
      geoCoordinates: item?.geoCoordinates || [],
      boundaries: item?.boundaries || [],
    }
  });

  const onSubmit: SubmitHandler<any> = async (data) => {
    try {
      if (id) {
        await updateZone({ id, data }).unwrap();
      } else {
        await createZone(data).unwrap();
      }

      toast.success(id
        ? t('zone.notifications.updated')
        : t('zone.notifications.created')
      );
      router.push(routes.zones.list);
    } catch (error) {
      console.error('Erreur lors de l\'envoi du formulaire: ', error);
      toast.error(t('common.errors.formSubmission'));
    }
  };

  // Composants à afficher pour chaque partie du formulaire
  const MAP_STEP_TO_COMPONENT: Record<string, React.ComponentType<any>> = {
    [formParts.generalInfo]: GeneralInfo,
    [formParts.addressInfo]: AddressInfo,
    [formParts.geolocation]: Geolocation,
    [formParts.deliverySettings]: DeliverySettings,
  };

  return (
    <div className="@container">
      <FormNav
        className={cn(
          layout === LAYOUT_OPTIONS.BERYLLIUM && 'z-[999] 2xl:top-[72px]'
        )}
      />
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className={cn(
            'relative z-[19] [&_label.block>span]:font-medium',
            isModalView ? '' : 'mt-6',
            className
          )}
        >
          <div className="mb-10 grid gap-7 divide-y divide-dashed divide-gray-200 @2xl:gap-9 @3xl:gap-11">
            {Object.entries(MAP_STEP_TO_COMPONENT).map(([key, Component]) => (
              <Element
                key={key}
                name={formParts[key as keyof typeof formParts]}
                className="pt-7 @2xl:pt-9 @3xl:pt-11 first:pt-0"
              >
                <Component />
              </Element>
            ))}
          </div>

          <FormFooter
            isLoading={isLoading || isLoadingUpdate}
            submitBtnText={id
              ? t('zone.actions.update')
              : t('zone.actions.create')
            }
          />
        </form>
      </FormProvider>
    </div>
  );
}