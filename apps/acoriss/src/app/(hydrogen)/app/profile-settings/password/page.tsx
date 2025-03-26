import { metaObject } from '@/config/site.config.tsx';
import PasswordSettingsView from '@shared//account-settings/password-settings.tsx';

export const metadata = {
  ...metaObject('Password'),
};

export default function ProfileSettingsFormPage() {
  return (
    <PasswordSettingsView
      settings={{
        currentPassword: '9876543210',
        newPassword: '',
        confirmedPassword: '',
      }}
    />
  );
}
