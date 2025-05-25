import { metaObject } from "@/config/site.config";
import OrganizationDashboard from "@shared/organization/dashboard";

export const metadata = {
  ...metaObject("Tableau de bord"),
};

export default function File() {
  return <OrganizationDashboard />;
}
