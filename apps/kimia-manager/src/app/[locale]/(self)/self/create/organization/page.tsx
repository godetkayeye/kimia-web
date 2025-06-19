import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { routes } from '@core/config/routes';
import AuthWrapperFour from "@shared/auth-layout/auth-wrapper-four";
import CreateOrganizationForm from "@shared/self/create/organization/create-organization-form";
import Logo from "@/components/logo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return {
    title: t('self.create.organization.title'),
    description: t('self.create.organization.description'),
  };
}

export default async function CreateOrganizationPage() {
  const t = await getTranslations();

  return (
    <AuthWrapperFour
      title={t('auth.createOrganization.title')}
      //description={t('auth.createOrganization.description')}
      isSocialLoginActive={false}
      //pageImage="/images/auth/create-organization.jpg"
    >
      <div className="flex flex-col items-center">
        <Link href="/" className="mb-7 inline-block">
          <Logo />
        </Link>
        <h2 className="mb-2 text-center text-[26px] font-bold leading-snug text-gray-1000 md:text-3xl md:!leading-normal lg:mb-3">
          {t('self.create.organization.heading')}
        </h2>
        <p className="text-center text-sm leading-loose text-gray-500 md:text-base lg:mb-8">
          {t('self.create.organization.subheading')}
        </p>
      </div>
      <CreateOrganizationForm />
      <div className="mt-8 text-center text-sm text-gray-500">
        {t('self.create.organization.alreadyHaveOrg')}{' '}
        <Link
          href={routes.self.create.organization}
          className="font-semibold text-gray-700 transition-colors hover:text-primary"
        >
          {t('self.create.organization.switchOrg')}
        </Link>
      </div>
    </AuthWrapperFour>
  );
}