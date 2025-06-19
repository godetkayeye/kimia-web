'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { toast } from 'react-hot-toast';
import { Card } from 'rizzui';
import { useGetZoneQuery, useUpdateZoneMutation } from '@core/services/zoneQuery';
import ZoneForm from '@shared/zones/create-edit';
import PageHeader from '@shared/page-header';
import { CreateZoneInput } from '@/validators/create-zone.schema';
import LoadingSpinner from '@shared/loading-spinner';
import ErrorMessage from '@shared/error-message';

export default function EditZonePage({ params }: { params: { id: string } }) {
  const { id } = params;
  const t = useTranslations();
  const router = useRouter();
  const { data: zone, isLoading, error: fetchError } = useGetZoneQuery(id);
  const [updateZone, { isLoading: isUpdating }] = useUpdateZoneMutation();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: CreateZoneInput) => {
    try {
      setError(null);
      await updateZone({ id, data }).unwrap();
      toast.success(t('zone.messages.updateSuccess'));
      router.push('/zones');
    } catch (error) {
      console.error('Failed to update zone:', error);
      setError(
        error.data?.message || t('zone.messages.updateError')
      );
      toast.error(error.data?.message || t('zone.messages.updateError'));
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (fetchError || !zone) {
    return <ErrorMessage message={t('zone.messages.notFound')} />;
  }

  return (
    <>
      <PageHeader
        title={t('zone.edit.title', { name: zone.name })}
        breadcrumb={[
          { name: t('dashboard.title'), href: '/' },
          { name: t('zone.list.title'), href: '/zones' },
          { name: zone.name },
          { name: t('common.edit') },
        ]}
      />

      <Card className="mb-8 p-7">
        {error && (
          <div className="mb-6 rounded border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}
        <ZoneForm 
          initialData={zone} 
          onSubmit={handleSubmit} 
          isSubmitting={isUpdating} 
        />
      </Card>
    </>
  );
}