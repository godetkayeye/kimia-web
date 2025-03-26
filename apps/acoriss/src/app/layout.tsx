import {Toaster} from 'react-hot-toast';
import GlobalDrawer from '@/app/shared/drawer-views/container';
import GlobalModal from '@/app/shared/modal-views/container';
import {JotaiProvider, ThemeProvider} from '@/app/shared/theme-provider';
import {siteConfig} from '@/config/site.config';
import {inter, lexendDeca} from '@/app/fonts';
import cn from '@core/utils/class-names';
import NextProgress from '@core/components/next-progress';
import 'swiper/css';
import 'swiper/css/navigation';
import '@/app/globals.css';
import ReduxProvider from "@/store/redux-provider.tsx";
import {authOptions} from "@/app/api/auth/[...nextauth]/auth-options.ts";
import AuthProvider from "@/app/api/auth/[...nextauth]/auth-provider.tsx";
import {getServerSession} from "next-auth";
import Image from "next/image";
import loaderAnimation from '@/../public/animations/Loading.gif'
import {Suspense} from "react";

export const metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

export default async function RootLayout({children,}: { children: React.ReactNode; }) {
  const session = await getServerSession<any>(authOptions);
  return (
    <html
      lang="fr"
      dir="ltr"
      suppressHydrationWarning
    >
    <body
      suppressHydrationWarning
      className={cn(inter.variable, lexendDeca.variable, 'font-inter')}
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
      <AuthProvider session={session}>
        <ReduxProvider>
          <ThemeProvider>
            <NextProgress/>
            <JotaiProvider>
              {children}
              <Toaster/>
              <GlobalDrawer/>
              <GlobalModal/>
            </JotaiProvider>
          </ThemeProvider>
        </ReduxProvider>
      </AuthProvider>
    </Suspense>
    </body>
    </html>
  );
}
