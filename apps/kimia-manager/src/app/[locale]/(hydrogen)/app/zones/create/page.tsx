'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { toast } from 'react-hot-toast';
import { useCreateZoneMutation } from '@core/services/zoneQuery';
import ZoneForm from '@shared/zones/create-edit';
import PageHeader from '@shared/page-header';
import { CreateZoneInput } from '@core/validators/create-zone.schema';

export default function CreateZonePage() {
  const t = useTranslations();
  const router = useRouter();
  const [createZone, { isLoading }] = useCreateZoneMutation();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: CreateZoneInput) => {
    try {
      setError(null);
      await createZone(data).unwrap();
      toast.success(t('zone.messages.createSuccess'));
      router.push('/zones');
    } catch (error) {
      console.error('Failed to create zone:', error);
      setError(
        error.data?.message || t('zone.messages.createError')
      );
      toast.error(error.data?.message || t('zone.messages.createError'));
    }
  };

  return (
    <>
      <PageHeader
        title={t('zone.create.title')}
        breadcrumb={[
          { name: t('dashboard.title'), href: '/' },
          { name: t('zone.list.title'), href: '/zones' },
          { name: t('zone.create.title') },
        ]}
      />

        {error && (
          <div className="mb-6 rounded border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}
        <ZoneForm onSubmit={handleSubmit} isSubmitting={isLoading} />
    </>
  );
}