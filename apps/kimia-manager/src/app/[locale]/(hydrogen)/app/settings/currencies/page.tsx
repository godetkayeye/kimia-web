import { metaObject } from '@/config/site.config';
import SchedulesSettingsView from '@shared/organization/settings/schedules-settings';

export const metadata = {
  ...metaObject('Schedule'),
};

export default function ScheduleSettingsFormPage() {
  return <SchedulesSettingsView />;
}
