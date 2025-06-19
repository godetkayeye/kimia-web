import ProfileMenu from "@/layouts/profile-menu";
import LanguageSwitcher from "./language-switcher";
import { PiGearDuotone } from "react-icons/pi";
import SettingsButton from "./settings-button";
import CurrencySwitcher from '@/layouts/currency-switcher'

export default function HeaderMenuRight() {
  return (
    <div className="ms-auto flex shrink-0 items-center gap-2 text-gray-700 xs:gap-3 xl:gap-4">
        <CurrencySwitcher />
      <LanguageSwitcher className="rounded-none shadow-none w-auto" />
      <SettingsButton
        className="rounded-full text-gray-700 shadow-none backdrop-blur-none hover:text-gray-1000 3xl:h-10 3xl:w-10 dark:bg-gray-100/0">
        <PiGearDuotone className="h-[22px] w-auto animate-spin-slow" />
      </SettingsButton>
      <ProfileMenu
        buttonClassName="w-auto sm:w-auto p-1 border border-gray-300"
        avatarClassName="!w-7 !h-7 sm:!h-8 sm:!w-8"
      />
    </div>
  );
}
