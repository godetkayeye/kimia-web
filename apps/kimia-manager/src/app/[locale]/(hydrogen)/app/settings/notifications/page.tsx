import { metaObject } from '@/config/site.config';
import NotificationsSettingsView from "@shared/organization/settings/notifications-settings";

export const metadata = {
  ...metaObject('Notifications Settings'),
};

export default function NotificationsSettingsFormPage() {
  return <NotificationsSettingsView />;
}
