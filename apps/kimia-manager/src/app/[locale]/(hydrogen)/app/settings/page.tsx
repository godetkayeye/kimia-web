import { metaObject } from '@/config/site.config';
import OrganizationInfoView from '@shared/organization/settings/general-settings';

export const metadata = {
  ...metaObject('Organization Settings'),
};

export default function OrganizationSettingsFormPage() {
  return <OrganizationInfoView />;
}
