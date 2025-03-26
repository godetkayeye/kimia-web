"use client";

import {Provider} from "jotai";
import {ThemeProvider as NextThemeProvider} from "next-themes";
import hideRechartsConsoleError from "@core/utils/recharts-console-error.ts";

hideRechartsConsoleError();

export function ThemeProvider({children}: React.PropsWithChildren) {
    return (
        <NextThemeProvider
            enableSystem={false}
            defaultTheme={'light'}
        >
            {children}
        </NextThemeProvider>
    );
}

export function JotaiProvider({children}: React.PropsWithChildren) {
    return <Provider>{children}</Provider>;
}
