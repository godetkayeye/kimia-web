import { metaObject } from '@/config/site.config.tsx';
import TeamSettingsView from '@shared//account-settings/team-settings.tsx';

export const metadata = {
  ...metaObject('Team'),
};

export default function ProfileSettingsFormPage() {
  return <TeamSettingsView />;
}
