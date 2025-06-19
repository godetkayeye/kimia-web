
import { metaObject } from '@/config/site.config';
import DevicesSettingsView from '@shared/organization/settings/devices-settings';

export const metadata = {
  ...metaObject('NFC'),
};

export default function NFCSettingsFormPage() {
  return <DevicesSettingsView />;
}
