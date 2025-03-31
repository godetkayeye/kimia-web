import { establishmentCookiesKey } from "@/config/constants";
import { routes } from "@/config/routes";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

export default function AppLayout({ children }: { children: ReactNode }) {
  const currentEstablishment = cookies().get(establishmentCookiesKey)

  if (currentEstablishment?.value) {
    return children
  }

  return redirect(routes.self)
}
