"use client";

import SimpleBar from "@core/ui/simplebar";
import ThemeSwitcher from "./settings/theme-switcher";
import DepartmentSwitcher from "@/app/shared/department-switcher";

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
