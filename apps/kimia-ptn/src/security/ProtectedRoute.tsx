'use client';

import React, {useEffect} from 'react';
import {useRouter} from 'next/navigation';
import {useSelector} from 'react-redux';
import {RootState} from '@/store';
import {protectedRoutes, selfRoutes} from '@/config/routes';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({children}) => {
    const router = useRouter();
    const {signedIn, user} = useSelector((state: RootState) => state.auth.session);
    const {projectSignedIn} = useSelector((state: RootState) => state.project.session);

    useEffect(() => {
        const path = window.location.pathname;
        const matchedSelfRoute = selfRoutes.find(route => path.match(new RegExp(route.path.replace(':path\\*', '.*'))));
        const matchedProtectedRoute = protectedRoutes.find(route => path.match(new RegExp(route.path.replace(':path\\*', '.*'))));

        if (matchedSelfRoute) {
            if (!signedIn) {
                router.push('/sign-in');
            } else if (projectSignedIn) {
                router.push('/self');
            }
            return;
        }

        if (matchedProtectedRoute) {
            if (!signedIn) {
                router.push('/sign-in');
            } else if (!projectSignedIn) {
                router.push('/self');
            } else if (matchedProtectedRoute.permissions.length > 0 && !matchedProtectedRoute.permissions.includes(user?.role)) {
                router.push('/access-denied');
            }
        }

    }, [signedIn, user, projectSignedIn, router]);

    return <>{children}</>;
};

export default ProtectedRoute;