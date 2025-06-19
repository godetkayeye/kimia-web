"use client";

import { Title, Text, Avatar, Button, Popover } from "rizzui";
import cn from "@core/utils/class-names";
import { routes } from "@core/config/routes";
import { Link } from "@/i18n/routing";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { signOut } from "next-auth/react";
import { deleteCookie } from "cookies-next";
import {organizationCookiesKey, tokenCookiesKey} from "@/config/constants";
import useAuth from "@/hooks/use-auth";
import {User} from "@core/types/user";

export default function ProfileMenu({
  buttonClassName,
  avatarClassName,
}: {
  buttonClassName?: string;
  avatarClassName?: string;
}) {
  const {user} = useAuth()
  const photoDefault = "https://isomorphic-furyroad.s3.amazonaws.com/public/avatars/avatar-01.webp"


  return (
    <ProfileMenuPopover>
      <Popover.Trigger>
        <button
          className={cn(
            "w-9 shrink-0 rounded-full outline-none focus-visible:ring-[1.5px] focus-visible:ring-gray-400 focus-visible:ring-offset-2 active:translate-y-px sm:w-10",
            buttonClassName
          )}
        >
          <Avatar
            src={user?.image?.contentUrl || photoDefault}
            name={user?.fullName ?? ''}
            className={cn("!h-9 w-9 sm:!h-10 sm:!w-10", avatarClassName)}
          />
        </button>
      </Popover.Trigger>

      <Popover.Content className="z-[9999] p-0 dark:bg-gray-100 [&>svg]:dark:fill-gray-100">
        <DropdownMenu user={user} photoDefault={photoDefault} />
      </Popover.Content>
    </ProfileMenuPopover>
  );
}

function ProfileMenuPopover({ children }: React.PropsWithChildren<{}>) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <Popover
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      shadow="sm"
      placement="bottom-end"
    >
      {children}
    </Popover>
  );
}

function DropdownMenu({ user, photoDefault }: { user?: User | null, photoDefault?: string }) {
  const t = useTranslations("common");

  const logout = () => {
    deleteCookie(tokenCookiesKey)
    deleteCookie(organizationCookiesKey)
    signOut({
      redirect: true,
      callbackUrl: routes.auth.login
    })
  }

  const menuItems = [
    {
      name: "text-my-profile",
      href: routes.self.profile,
    },
    {
      name: "text-self-page",
      href: routes.self.index,
    },
    {
      name: "text-account-settings",
      href: routes.organizations.settings.general,
    },
    {
      name: "text-activity-log",
      href: "#",
    },
  ];

  return (
    <div className="w-64 text-left rtl:text-right">
      <div className="flex items-center border-b border-gray-300 px-4 pb-4 pt-4">
        <Avatar
          src={user?.image?.contentUrl || photoDefault}
          name={user?.fullName || ''}
        />
        <div className="ms-3">
          <Title
            as="h6"
            className="font-semibold"
          >
            {user?.fullName}
          </Title>
          <Text className="text-gray-600">{user?.email}</Text>
        </div>
      </div>
      <div className="grid px-3.5 py-3.5 font-medium text-gray-700">
        {/* <Button
          className="h-auto w-full justify-start p-0 font-medium text-gray-700 outline-none focus-within:text-gray-600 hover:text-gray-900 focus-visible:ring-0"
          variant="text"
          onClick={}
        >
          {t("text-sign-out")}
        </Button> */}
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="group my-0.5 flex items-center rounded-md px-2.5 py-2 hover:bg-gray-100 focus:outline-none hover:dark:bg-gray-50/50"
          >
            {t(item.name)}
          </Link>
        ))}
      </div>
      <div className="border-t border-gray-300 px-6 pb-6 pt-5">
        <Button
          className="h-auto w-full justify-start p-0 font-medium text-gray-700 outline-none focus-within:text-gray-600 hover:text-gray-900 focus-visible:ring-0"
          variant="text"
          onClick={logout}
        >
          {t("text-sign-out")}
        </Button>
      </div>
    </div>
  );
}
