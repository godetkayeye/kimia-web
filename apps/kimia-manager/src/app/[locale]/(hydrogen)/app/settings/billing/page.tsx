import { metaObject } from '@/config/site.config';
import BillingSettingsView from '@shared/organization/settings/billing-settings';

export const metadata = {
  ...metaObject('Billing'),
};

export default function IntegrationSettingsFormPage() {
  return <BillingSettingsView />;
}
