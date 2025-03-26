import PageHeader from '@shared//page-header.tsx';
import ProfileSettingsNav from '@shared//account-settings/navigation.tsx';

const pageHeader = {
  title: 'Paramètres de compte',
  breadcrumb: [
    {
      href: '/',
      name: 'Accueil',
    },
    {
      name: 'Paramètres de compte',
    },
  ],
};

export default function ProfileSettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <ProfileSettingsNav />
      {children}
    </>
  );
}
