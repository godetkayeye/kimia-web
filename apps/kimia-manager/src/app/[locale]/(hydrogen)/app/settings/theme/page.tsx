import { metaObject } from '@/config/site.config';
import ThemeSettingsView from "@shared/organization/settings/theme-settings";

export const metadata = {
  ...metaObject('Theme'),
};

export default function ThemeSettingsFormPage() {
  return <ThemeSettingsView />;
}
