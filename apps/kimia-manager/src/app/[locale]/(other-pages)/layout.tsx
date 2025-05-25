'use client';

import Link from 'next/link';
import cn from '@core/utils/class-names';
import { usePathname } from 'next/navigation';
import { routes } from '@core/config/routes';
import React from "react";
import useOrganization from "@core/hooks/use-organization";
import Logo from "@/components/logo";

const ignoreBackButtonRoutes = [routes.accessDenied, routes.notFound];

export default function OtherPagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathName = usePathname();
  const {isOrganizationAuthenticated} = useOrganization();
  let notIn = !ignoreBackButtonRoutes.includes(pathName);



  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] dark:bg-gray-50">
      <div className="sticky top-0 z-40 px-6 py-5 backdrop-blur-lg lg:backdrop-blur-none xl:px-10 xl:py-8">
        <div
          className={cn(
            'mx-auto flex max-w-[1520px] items-center',
            notIn ? 'justify-between' : 'justify-center'
          )}
        >
          <Link href={isOrganizationAuthenticated ? routes.organization.dashboard : '/'}>
            <Logo />
          </Link>
        </div>
      </div>
      {children}
    </div>
  );
}
