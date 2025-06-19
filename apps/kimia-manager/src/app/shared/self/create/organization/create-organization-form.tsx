'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Controller, SubmitHandler } from 'react-hook-form';
import { Form } from '@core/ui/form';
import { Button, Input, Select, Textarea, Text } from 'rizzui';
import { routes } from '@core/config/routes';
import { useCreateOrganizationMutation } from '@core/services/organizationQuery';
import { useSubscribeMutation } from '@core/services/subscriptionQuery';
import { CreateOrganizationInput, createOrganizationSchema } from './organization.schema';
import { BillingPeriodEnum } from '@core/types/subscription';
import { useGetSubscriptionPlansQuery } from '@core/services/subscriptionQuery';
import toast from 'react-hot-toast';
import { countries } from '@core/utils/countries';
import {OrganizationTypeEnum} from "@core/types/organization";
import {Locale} from "@core/config/enums";

export default function CreateOrganizationForm() {
  const t = useTranslations();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [createOrganization] = useCreateOrganizationMutation();
  const [subscribe] = useSubscribeMutation();
  const { data: subscriptionPlans, isLoading: isLoadingPlans } = useGetSubscriptionPlansQuery();

  const organizationTypes = [
    { value: OrganizationTypeEnum.COMPANY, label: t('organization.type.company') },
    { value: OrganizationTypeEnum.ASSOCIATION, label: t('organization.type.association') },
    { value: OrganizationTypeEnum.SCHOOL, label: t('organization.type.school') },
    { value: OrganizationTypeEnum.CHURCH, label: t('organization.type.church') },
    { value: OrganizationTypeEnum.GOVERNMENT, label: t('organization.type.government') },
    { value: OrganizationTypeEnum.OTHER, label: t('organization.type.other') },
  ];

  const locales = [
    { value: Locale.FRENCH, label: t('common.language.french') },
    { value: Locale.ENGLISH, label: t('common.language.english') },
  ];

  const billingPeriods = [
    { value: BillingPeriodEnum.MONTHLY, label: t('subscription.billingPeriod.monthly') },
    { value: BillingPeriodEnum.QUARTERLY, label: t('subscription.billingPeriod.quarterly') },
    { value: BillingPeriodEnum.BIANNUAL, label: t('subscription.billingPeriod.biannual') },
    { value: BillingPeriodEnum.ANNUAL, label: t('subscription.billingPeriod.annual') },
  ];

  const onSubmit: SubmitHandler<CreateOrganizationInput> = async (data) => {
    setIsLoading(true);
    try {
      // Créer l'organisation
      const organization = await createOrganization({
        name: data.name,
        description: data.description,
        slogan: data.slogan,
        type: data.type,
        size: data.size,
        email: data.email,
        phone: data.phone,
        website: data.website,
        address: data.address,
        city: data.city,
        zipCode: data.zipCode,
        country: data.country,
        theme: data.theme,
        locale: data.locale,
      }).unwrap();

      // Si un plan d'abonnement est sélectionné, créer l'abonnement
      if (data.subscriptionPlan) {
        try {
          await subscribe({
            plan: data.subscriptionPlan,
            period: data.billingPeriod || BillingPeriodEnum.MONTHLY,
            autoRenew: true,
            processPaymentNow: false,
          }).unwrap();
        } catch (subscriptionError) {
          console.error('Error creating subscription:', subscriptionError);
          // Continuer même si l'abonnement échoue, l'utilisateur pourra le configurer plus tard
        }
      }

      toast.success(
        <Text as="b">{t('organization.create.success')}</Text>
      );

      // Rediriger vers la page de connexion à l'organisation
      router.push(routes.organizations.dashboard);
    } catch (error) {
      console.error('Error creating organization:', error);
      toast.error(
        <Text as="b">{t('organization.create.error')}</Text>
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Form<CreateOrganizationInput>
      validationSchema={createOrganizationSchema}
      onSubmit={onSubmit}
      useFormProps={{
        defaultValues: {
          type: OrganizationTypeEnum.COMPANY,
          locale: Locale.FRENCH,
        },
      }}
    >
      {({ register, control, formState: { errors } }) => (
        <div className="space-y-5">
          <Input
            type="text"
            label={t('organization.form.name')}
            placeholder={t('organization.form.namePlaceholder')}
            className="[&>label>span]:font-medium"
            {...register('name')}
            error={errors.name?.message}
          />
          
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Input
              type="email"
              label={t('organization.form.email')}
              placeholder={t('organization.form.emailPlaceholder')}
              className="[&>label>span]:font-medium"
              {...register('email')}
              error={errors.email?.message}
            />
            
            <Input
              type="tel"
              label={t('organization.form.phone')}
              placeholder={t('organization.form.phonePlaceholder')}
              className="[&>label>span]:font-medium"
              {...register('phone')}
              error={errors.phone?.message}
            />
          </div>
          
          <Textarea
            label={t('organization.form.description')}
            placeholder={t('organization.form.descriptionPlaceholder')}
            className="[&>label>span]:font-medium"
            {...register('description')}
            error={errors.description?.message}
          />
          
          <Input
            type="text"
            label={t('organization.form.slogan')}
            placeholder={t('organization.form.sloganPlaceholder')}
            className="[&>label>span]:font-medium"
            {...register('slogan')}
            error={errors.slogan?.message}
          />
          
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Controller
              name="type"
              control={control}
              render={({ field: { value, onChange } }) => (
                <Select
                  label={t('organization.form.type')}
                  placeholder={t('organization.form.typePlaceholder')}
                  options={organizationTypes}
                  value={organizationTypes.find((option) => option.value === value)}
                  onChange={(selectedOption) => onChange(selectedOption?.value)}
                  getOptionValue={(option) => option.value}
                  displayValue={(selected) => selected?.label}
                  error={errors.type?.message}
                  className="[&>label>span]:font-medium"
                />
              )}
            />
            
            <Input
              type="number"
              label={t('organization.form.size')}
              placeholder={t('organization.form.sizePlaceholder')}
              className="[&>label>span]:font-medium"
              {...register('size')}
              error={errors.size?.message}
            />
          </div>
          
          <Input
            type="url"
            label={t('organization.form.website')}
            placeholder={t('organization.form.websitePlaceholder')}
            className="[&>label>span]:font-medium"
            {...register('website')}
            error={errors.website?.message}
          />
          
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Input
              type="text"
              label={t('organization.form.address')}
              placeholder={t('organization.form.addressPlaceholder')}
              className="[&>label>span]:font-medium"
              {...register('address')}
              error={errors.address?.message}
            />
            
            <Input
              type="text"
              label={t('organization.form.city')}
              placeholder={t('organization.form.cityPlaceholder')}
              className="[&>label>span]:font-medium"
              {...register('city')}
              error={errors.city?.message}
            />
          </div>
          
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Input
              type="text"
              label={t('organization.form.zipCode')}
              placeholder={t('organization.form.zipCodePlaceholder')}
              className="[&>label>span]:font-medium"
              {...register('zipCode')}
              error={errors.zipCode?.message}
            />
            
            <Controller
              name="country"
              control={control}
              render={({ field: { value, onChange } }) => (
                <Select
                  label={t('organization.form.country')}
                  placeholder={t('organization.form.countryPlaceholder')}
                  options={countries.map(country => ({
                    value: country.code,
                    label: country.name
                  }))}
                  value={countries.find(country => country.code === value)
                    ? { value, label: countries.find(country => country.code === value)?.name || '' }
                    : undefined}
                  onChange={(selectedOption) => onChange(selectedOption?.value)}
                  getOptionValue={(option) => option.value}
                  displayValue={(selected) => selected?.label}
                  error={errors.country?.message}
                  className="[&>label>span]:font-medium"
                />
              )}
            />
          </div>
          
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Controller
              name="locale"
              control={control}
              render={({ field: { value, onChange } }) => (
                <Select
                  label={t('organization.form.locale')}
                  placeholder={t('organization.form.localePlaceholder')}
                  options={locales}
                  value={locales.find((option) => option.value === value)}
                  onChange={(selectedOption) => onChange(selectedOption?.value)}
                  getOptionValue={(option) => option.value}
                  displayValue={(selected) => selected?.label}
                  error={errors.locale?.message}
                  className="[&>label>span]:font-medium"
                />
              )}
            />
            
            <Controller
              name="subscriptionPlan"
              control={control}
              render={({ field: { value, onChange } }) => (
                <Select
                  label={t('organization.form.subscriptionPlan')}
                  placeholder={t('organization.form.subscriptionPlanPlaceholder')}
                  options={subscriptionPlans?.map(plan => ({
                    value: plan.id,
                    label: `${plan.name} (${plan.price} ${plan.currency?.code || 'USD'})`
                  })) || []}
                  value={subscriptionPlans?.find(plan => plan.id === value)
                    ? { 
                        value, 
                        label: `${subscriptionPlans.find(plan => plan.id === value)?.name} (${subscriptionPlans.find(plan => plan.id === value)?.price} ${subscriptionPlans.find(plan => plan.id === value)?.currency?.code || 'USD'})` 
                      }
                    : undefined}
                  onChange={(selectedOption) => onChange(selectedOption?.value)}
                  getOptionValue={(option) => option.value}
                  displayValue={(selected) => selected?.label}
                  error={errors.subscriptionPlan?.message}
                  className="[&>label>span]:font-medium"
                  isLoading={isLoadingPlans}
                />
              )}
            />
          </div>
          
          <Controller
            name="billingPeriod"
            control={control}
            defaultValue={BillingPeriodEnum.MONTHLY}
            render={({ field: { value, onChange } }) => (
              <Select
                label={t('organization.form.billingPeriod')}
                placeholder={t('organization.form.billingPeriodPlaceholder')}
                options={billingPeriods}
                value={billingPeriods.find((option) => option.value === value)}
                onChange={(selectedOption) => onChange(selectedOption?.value)}
                getOptionValue={(option) => option.value}
                displayValue={(selected) => selected?.label}
                error={errors.billingPeriod?.message}
                className="[&>label>span]:font-medium"
              />
            )}
          />
          
          <Button
            className="w-full"
            type="submit"
            isLoading={isLoading}
          >
            {t('organization.form.submit')}
          </Button>
        </div>
      )}
    </Form>
  );
}