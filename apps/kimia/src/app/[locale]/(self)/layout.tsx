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
  return <LithiumLayout>{children}</LithiumLayout>;
}
