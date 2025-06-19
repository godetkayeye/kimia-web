import { metaObject } from '@/config/site.config';
import IntegrationsSettingsView from '@shared/organization/settings/integrations-settings';

export const metadata = {
  ...metaObject('Integrations'),
};

export default function IntegrationSettingsFormPage() {
  return <IntegrationsSettingsView />;
}
