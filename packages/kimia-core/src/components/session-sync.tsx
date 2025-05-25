"use client";

import { useEffect } from 'react';
import { getCookie, deleteCookie } from 'cookies-next';
import { userStorageKey } from '@core/config/constants';
import { useSession } from 'next-auth/react';

export default function SessionSync() {
    const { data: session } = useSession();

    useEffect(() => {
        // Synchroniser les données de session avec localStorage
        
        // 1. Vérifier s'il y a des données utilisateur dans les cookies à synchroniser
        const userDataCookie = getCookie(userStorageKey);
        if (userDataCookie) {
            try {
                // Enregistrer dans localStorage
                localStorage.setItem(userStorageKey, userDataCookie.toString());
                // Supprimer le cookie après utilisation
                deleteCookie(userStorageKey);
            } catch (error) {
                console.error('Error saving user data to localStorage:', error);
            }
        }
        
        // 2. Synchroniser depuis la session si disponible
        if (session?.user) {
            try {
                localStorage.setItem(userStorageKey, JSON.stringify(session.user));
            } catch (error) {
                console.error('Error syncing session to localStorage:', error);
            }
        }
    }, [session]);

    return null;
}