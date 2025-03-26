import { metaObject } from '@/config/site.config.tsx';
import IntegrationSettingsView from '@shared//account-settings/integration-settings.tsx';

export const metadata = {
  ...metaObject('Integration'),
};

export default function IntegrationSettingsFormPage() {
  return <IntegrationSettingsView />;
}
