import { metaObject } from '@/config/site.config.tsx';
import NotificationSettingsView from '@shared//account-settings/notification-settings.tsx';

export const metadata = {
  ...metaObject('Notification'),
};

export default function IntegrationSettingsFormPage() {
  return <NotificationSettingsView />;
}
