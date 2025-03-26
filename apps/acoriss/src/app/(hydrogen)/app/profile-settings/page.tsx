import { metaObject } from '@/config/site.config.tsx';
import PersonalInfoView from '@shared//account-settings/personal-info.tsx';

export const metadata = {
  ...metaObject('Paramètres de compte'),
};

export default function ProfileSettingsFormPage() {
  return <PersonalInfoView />;
}
