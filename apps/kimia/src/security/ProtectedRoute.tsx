"use client";

import React from 'react';
// import { useRouter } from 'next/navigation';
// import { useSelector } from 'react-redux';
// import { RootState } from '@/store';
// import {protectedRoutes, routes} from '@/config/routes';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // const router = useRouter();
    // const { signedIn, user } = useSelector((state: RootState) => state.auth.session);

    // useEffect(() => {
    //     const path = window.location.pathname;
    //     const route = protectedRoutes.find(route => path.match(new RegExp(route.path.replace(':path\\*', '.*'))));

    //     if (route) {
    //         if (!signedIn) {
    //             router.push(routes.login);
    //         } else if (route.permissions.length > 0 && !route.permissions.includes(user?.role)) {
    //             router.push(routes.accessDenied);
    //         }
    //     }
    // }, [signedIn, user, router]);

    return <>{children}</>;
};

export default ProtectedRoute;