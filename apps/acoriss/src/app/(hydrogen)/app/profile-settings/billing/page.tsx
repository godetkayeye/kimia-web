import { metaObject } from '@/config/site.config.tsx';
import BillingSettingsView from '@shared//account-settings/billing-settings.tsx';

export const metadata = {
  ...metaObject('Billing'),
};

export default function IntegrationSettingsFormPage() {
  return <BillingSettingsView />;
}
