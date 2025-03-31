"use client";

import SimpleBar from "@/ui/simplebar";
import ThemeSwitcher from "./settings/theme-switcher";
import DepartmentSwitcher from "@shared//department-switcher.tsx";

export default function SettingsDrawer() {
  return (
    <>
      <SimpleBar className="h-[calc(100%-138px)]">
        <div className="px-5 py-6">
          <ThemeSwitcher />
          <DepartmentSwitcher />
        </div>
      </SimpleBar>
    </>
  );
}
