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
import ReduxProvider from "@/store/redux-provider";
import {authOptions} from "@/app/api/auth/[...nextauth]/auth-options";
import AuthProvider from "@/app/api/auth/[...nextauth]/auth-provider";
import {getServerSession} from "next-auth";
import UserSync from "@/components/auth/user-sync";

export const metadata = {
    title: siteConfig.title,
    description: siteConfig.description,
};

export default async function RootLayout({children,}: { children: React.ReactNode; }) {
    const session = await getServerSession<any>(authOptions);
    return (
        <html
            lang="en"
            dir="ltr"
            suppressHydrationWarning
        >
        <body
            suppressHydrationWarning
            className={cn(inter.variable, lexendDeca.variable, 'font-inter')}
        >
        <AuthProvider session={session}>
            <ReduxProvider>
                <ThemeProvider>
                    <UserSync/>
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
        </body>
        </html>
    );
}
