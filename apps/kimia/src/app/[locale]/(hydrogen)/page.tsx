import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { redirect } from "next/navigation";

export const metadata = {
  ...metaObject(),
};

export default function DashboardPage() {
  return redirect(routes.pos.index)
}
