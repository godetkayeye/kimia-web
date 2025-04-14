import { routes } from "@/config/routes";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";
import {organizationCookiesKey} from "@/config/constants.ts";

export default function AppLayout({ children }: { children: ReactNode }) {
  const currentEstablishment = cookies().get(organizationCookiesKey)

  if (currentEstablishment?.value) {
    return children
  }

  return redirect(routes.self.index)
}
