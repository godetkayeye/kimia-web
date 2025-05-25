'use client';

import {SessionProvider, signOut} from 'next-auth/react';
import React, {useEffect} from "react";
import {jwtDecode} from "jwt-decode";
import {deleteCookie, getCookie} from "cookies-next";
import {tokenCookiesKey} from "@core/config/constants";

export default function AuthProvider({children, session}: {
    children: React.ReactNode;
    session: any;
}): React.ReactNode {
    const token = getCookie(tokenCookiesKey)

    const onSignOut = async () => {
        deleteCookie(tokenCookiesKey)
        await signOut({callbackUrl: '/'});
    };

    useEffect(() => {
        const checkTokenExpiration = async () => {
            if (token) {
                const {exp} = jwtDecode<{ exp: number }>(token);
                const currentTime = Math.floor(Date.now() / 1000);

                if (exp < currentTime)
                    await onSignOut()
            }
        };

        checkTokenExpiration();

        const interval = setInterval(checkTokenExpiration, 30 * 1000);

        return () => clearInterval(interval);
    }, [token]);

    return <SessionProvider session={session}>{children}</SessionProvider>;
}
