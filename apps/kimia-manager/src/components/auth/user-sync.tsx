'use client';

import { useEffect, useCallback } from 'react';
import useAuth from '@/hooks/use-auth';
import { useSession } from 'next-auth/react';
import { useDispatch } from 'react-redux';
import { setUser, clearUser, setLoading } from '@core/store/user/userSlice';
import { User } from '@core/types/user';
import { userStorageKey } from '@core/config/constants';

export default function UserSync() {
  const { data: session, status } = useSession();
  const dispatch = useDispatch();
  const { refreshUserData } = useAuth();

  // Fonction pour sauvegarder l'utilisateur dans localStorage
  const saveUserToStorage = useCallback((userData: User) => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(userStorageKey, JSON.stringify(userData));
      }
    } catch (error) {
      console.error('Error saving user to localStorage:', error);
    }
  }, []);

  // Synchroniser l'état de la session avec le store Redux
  useEffect(() => {
    if (status === 'loading') {
      dispatch(setLoading(true));
    } else if (status === 'authenticated' && session?.user) {
      const userData = session.user as unknown as User;
      dispatch(setUser(userData));
      saveUserToStorage(userData);
      
      // Rafraîchir les données utilisateur depuis l'API
      refreshUserData().then(freshUserData => {
        if (freshUserData) {
          dispatch(setUser(freshUserData));
          saveUserToStorage(freshUserData);
        }
      }).catch(error => {
        console.error('Failed to refresh user data:', error);
      });
    } else if (status === 'unauthenticated') {
      // Nettoyer le localStorage lors de la déconnexion
      if (typeof window !== 'undefined') {
        localStorage.removeItem(userStorageKey);
      }
      dispatch(clearUser());
    }
  }, [session, status, dispatch, refreshUserData, saveUserToStorage]);

  // Rafraîchir les données utilisateur périodiquement
  useEffect(() => {
    // Rafraîchir les données toutes les 15 minutes
    const interval = setInterval(() => {
      if (status === 'authenticated') {
        refreshUserData().then(freshUserData => {
          if (freshUserData) {
            dispatch(setUser(freshUserData));
            saveUserToStorage(freshUserData);
          }
        }).catch(error => {
          console.error('Failed to refresh user data:', error);
        });
      }
    }, 15 * 60 * 1000);

    return () => clearInterval(interval);
  }, [status, refreshUserData, dispatch, saveUserToStorage]);

  return null; // Ce composant ne rend rien
}