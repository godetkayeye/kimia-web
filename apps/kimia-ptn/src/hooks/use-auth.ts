'use client';

import { useCallback } from 'react';
import { useSession } from 'next-auth/react';
import { User } from '@core/types/user';

export default function useAuth() {
  const { data: session } = useSession();

  const refreshUserData = useCallback(async (): Promise<User | null> => {
    try {
      if (!session?.user) return null;

      // Récupérer le token d'accès de la session
      const accessToken = (session as any)?.accessToken;
      
      if (!accessToken) {
        console.warn('No access token found in session');
        return null;
      }

      // Faire un appel API pour récupérer les données utilisateur à jour
      const response = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch user data');
      }

      const userData = await response.json();
      return userData as User;
    } catch (error) {
      console.error('Error refreshing user data:', error);
      return null;
    }
  }, [session]);

  return {
    refreshUserData,
  };
}