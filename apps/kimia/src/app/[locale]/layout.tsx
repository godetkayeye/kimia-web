import dynamic from "next/dynamic";
import { Toaster } from "react-hot-toast";
import GlobalDrawer from "@/app/shared/drawer-views/container";
import GlobalModal from "@/app/shared/modal-views/container";
import { JotaiProvider, ThemeProvider } from "@/app/shared/theme-provider";
import { siteConfig } from "@/config/site.config";
import { inter, lexendDeca } from "@/app/fonts";
import cn from "@/utils/class-names";
import "./globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { dir } from "@/i18n/direction";
import ReduxProvider from "@/store/redux-provider.tsx";
import ProtectedRoute from "@/security/ProtectedRoute.tsx";
import NextAuthSessionProvider from "@/components/core/session-provider";
import { Suspense } from "react";
import Image from "next/image";
import loaderAnimation from '@/../public/animations/Loading.gif'

const NextProgress = dynamic(() => import("@/components/next-progress"), {
  ssr: false,
});

export const metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

export default async function RootLayout(
  {
    children,
    params: { locale },
  }: {
    children: React.ReactNode;
    params: { locale: string };
  }) {
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={dir(locale)}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className={cn(inter.variable, lexendDeca.variable, "font-inter")}
      >

      <Suspense fallback={
        <div className="w-screen min-h-screen flex items-center flex-col gap-1 justify-center">
          <Image
              src={loaderAnimation}
              unoptimized
              alt="Loader animation"
              width={90}
              height={90}
          />
          <p className="">
            Loading...
          </p>
        </div>
      }>
          <NextIntlClientProvider
            locale={locale}
            messages={messages}
          >
            <NextAuthSessionProvider>
              <ReduxProvider>
                <ProtectedRoute>
                  <ThemeProvider>
                    <NextProgress />
                    <JotaiProvider>
                      {children}
                      <Toaster />
                      <GlobalDrawer />
                      <GlobalModal />
                    </JotaiProvider>
                  </ThemeProvider>
                </ProtectedRoute>
              </ReduxProvider>
            </NextAuthSessionProvider>
          </NextIntlClientProvider>
        </Suspense>
      </body>
    </html>
  );
}
