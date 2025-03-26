"use client";

import SimpleBar from "simplebar-react";
import DepartmentSwitcher from "../atoms/department-switcher";

export default function SettingsDrawer() {
    return (
        <>
            <SimpleBar className="h-[calc(100%-138px)]">
                <div className="px-5 py-6">
                    <DepartmentSwitcher/>
                </div>
            </SimpleBar>
        </>
    );
}
