import ProfileSettingsView from '@shared//account-settings/profile-settings.tsx';
import { metaObject } from '@/config/site.config.tsx';

export const metadata = {
  ...metaObject('Profile'),
};

export default function ProfileSettingsFormPage() {
  return <ProfileSettingsView />;
}
