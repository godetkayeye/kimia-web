import { metaObject } from '@/config/site.config.tsx';
import SelfDashboard from "@shared//self-dashboard";
import { redirect, RedirectType } from "next/navigation";
import { routes } from "@/config/routes.ts";
import currentOrganization from "@/services/organization";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export const metadata = {
  ...metaObject("Mon tableau de bord"),
}

export default async function SelfDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect(routes.signIn, RedirectType.replace);
  }

  if (currentOrganization) {
    redirect(routes.project.dashboard, RedirectType.replace);
  }

  return <SelfDashboard/>;
}
