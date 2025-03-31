"use client";
import { LAYOUT_OPTIONS } from "@/config/enums";
import { useLayout } from "@/layouts/use-layout";
import HydrogenLayout from "@/layouts/hydrogen/layout";
import HeliumLayout from "@/layouts/helium/helium-layout";
import BerylLiumLayout from "@/layouts/beryllium/beryllium-layout";
import { useIsMounted } from "@/hooks/use-is-mounted";
import LithiumLayout from "@/layouts/lithium/lithium-layout";
import BoronLayout from "@/layouts/boron/boron-layout";
import CarbonLayout from "@/layouts/carbon/carbon-layout";
import { useLocale } from "next-intl";
import { routes } from "@/config/routes.ts";
import { usePathname } from "next/navigation";

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  const { layout } = useLayout();
  const isMounted = useIsMounted();
  const locale = useLocale();
  const pathname = usePathname();

  const selectedPages = [
    routes.self,
    routes.pos.index,
  ]
  const selectedLithiumPage = selectedPages
    .map(page => `/${locale}${page}`)
    .includes(pathname);

  if (!isMounted) {
    return null;
  }

  if (selectedLithiumPage || layout === LAYOUT_OPTIONS.LITHIUM) {
    return <LithiumLayout>{children}</LithiumLayout>;
  }

  if (layout === LAYOUT_OPTIONS.HELIUM) {
    return <HeliumLayout>{children}</HeliumLayout>;
  }
  if (layout === LAYOUT_OPTIONS.BERYLLIUM) {
    return <BerylLiumLayout>{children}</BerylLiumLayout>;
  }
  if (layout === LAYOUT_OPTIONS.BORON) {
    return <BoronLayout>{children}</BoronLayout>;
  }
  if (layout === LAYOUT_OPTIONS.CARBON) {
    return <CarbonLayout>{children}</CarbonLayout>;
  }

  return <HydrogenLayout>{children}</HydrogenLayout>;
}
