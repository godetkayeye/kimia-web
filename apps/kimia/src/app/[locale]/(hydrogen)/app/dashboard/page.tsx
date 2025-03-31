import FileDashboard from "@/app/shared/file/dashboard";
import { metaObject } from "@/config/site.config";

export const metadata = {
  ...metaObject("Tableau de bord"),
};

export default function File() {
  return <FileDashboard />;
}
