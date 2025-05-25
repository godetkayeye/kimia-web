"use client";
import { LAYOUT_OPTIONS } from "@core/config/enums";
import { useLayout } from "@/layouts/use-layout";
import HydrogenLayout from "@/layouts/hydrogen/layout";
import HeliumLayout from "@/layouts/helium/helium-layout";
import BerylLiumLayout from "@/layouts/beryllium/beryllium-layout";
import { useIsMounted } from "@core/hooks/use-is-mounted";
import BoronLayout from "@/layouts/boron/boron-layout";
import CarbonLayout from "@/layouts/carbon/carbon-layout";
import {useApplyColorPreset, useColorPresets} from "@/layouts/settings/use-theme-color";
import {usePresets} from "@config/color-presets";

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  const { layout } = useLayout();
  const isMounted = useIsMounted();

  const COLOR_PRESETS = usePresets();
  const { colorPresets } = useColorPresets();
  useApplyColorPreset<any>(colorPresets ?? COLOR_PRESETS[0].colors);

  if (!isMounted)
    return null;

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
