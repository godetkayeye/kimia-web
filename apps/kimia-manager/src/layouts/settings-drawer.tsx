'use client'

import SimpleBar from '@core/ui/simplebar'
import ThemeSwitcher from './settings/theme-switcher'
import DepartmentSwitcher from '@/app/shared/department-switcher'
import ColorOptions from '@/layouts/settings/color-options'
import LayoutSwitcher from '@/layouts/layout-switcher'

export default function SettingsDrawer() {
    return (
        <SimpleBar className="h-[calc(100%-138px)]">
            <div className="px-5 py-6">
                <ThemeSwitcher />
                <DepartmentSwitcher />
                <ColorOptions />
            </div>
        </SimpleBar>
    )
}
