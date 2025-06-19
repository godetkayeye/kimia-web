import { useRouter } from "next/navigation";
import { signOut as nextAuthSignOut, useSession } from "next-auth/react";
import { useSelector, useDispatch } from "react-redux";
import { User } from "@core/types/user";
import { Member } from "@core/types/member";
import { Role } from "@core/config/enums";
import { useEffect, useCallback } from "react";
import { setUser, clearUser, setLoading } from "@/store/user/userSlice";
import { userStorageKey } from "@core/config/constants";
import { useGetUserAboutQuery } from '@core/services/userQuery';
import { useGetCurrentMemberQuery } from '@core/services/memberQuery';

interface UseAuthReturn {
  user: User | null;
  member: Member | null;
  signOut: () => Promise<void>;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  hasRole: (role: Role) => boolean;
  hasAnyRole: (roles: Role[]) => boolean;
  hasAllRoles: (roles: Role[]) => boolean;
  hasPermission: (permission: string | string[] | Role | Role[]) => boolean;
  hasAnyPermission: (permissions: (string | Role)[]) => boolean;
  hasAllPermissions: (permissions: (string | Role)[]) => boolean;
  isLoading: boolean;
  isAuthenticated: boolean;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isFullyVerified: boolean;
  refreshUserData: () => Promise<User | null>;
}

function useAuth(): UseAuthReturn {
  const { user, isLoading, isAuthenticated } = useSelector((state: any) => state.user);
  const router = useRouter();
  const dispatch = useDispatch();
  const { data: session, status: sessionStatus } = useSession();
  const { data: member } = useGetCurrentMemberQuery();

  // Utiliser RTK Query pour récupérer les données utilisateur
  const {
    data: userAbout,
    isLoading: isLoadingUserAbout,
    refetch: refetchUserAbout
  } = useGetUserAboutQuery(undefined, {
    // Ne pas exécuter la requête si l'utilisateur n'est pas authentifié
    skip: !isAuthenticated && sessionStatus !== 'authenticated',
    // Rafraîchir les données toutes les 15 minutes
    pollingInterval: 15 * 60 * 1000,
  });

  // Effet pour récupérer l'utilisateur depuis localStorage si Redux n'a pas d'utilisateur
  useEffect(() => {
    if (!user && !isLoading && typeof window !== 'undefined') {
      try {
        const storedUser = localStorage.getItem(userStorageKey);
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          dispatch(setUser(parsedUser));
        }
      } catch (error) {
        console.error('Error loading user from localStorage:', error);
      }
    }
  }, [user, isLoading, dispatch]);

  // Effet pour mettre à jour le store avec les données de session NextAuth
  useEffect(() => {
    if (sessionStatus === 'loading') {
      dispatch(setLoading(true));
    } else if (sessionStatus === 'authenticated' && session?.user) {
      dispatch(setUser(session.user as unknown as User));
    }
  }, [session, sessionStatus, dispatch]);

  // Effet pour mettre à jour le store avec les données de /users/about
  useEffect(() => {
    if (userAbout && !isLoading) {
      dispatch(setUser(userAbout));

      // Sauvegarder dans localStorage pour la persistance
      if (typeof window !== 'undefined') {
        localStorage.setItem(userStorageKey, JSON.stringify(userAbout));
      }
    }
  }, [userAbout, isLoading, dispatch]);

  const signOut = async () => {
    // Nettoyer le localStorage avant de se déconnecter
    if (typeof window !== 'undefined') {
      localStorage.removeItem(userStorageKey);
    }

    dispatch(clearUser());
    await nextAuthSignOut();
    router.push('/login');
  };

  // Fonction pour rafraîchir manuellement les données utilisateur
  const refreshUserData = useCallback(async () => {
    if (isAuthenticated) {
      try {
        const result = await refetchUserAbout();
        return result.data;
      } catch (error) {
        console.error('Error refreshing user data:', error);
        return null;
      }
    }
    return null;
  }, [isAuthenticated, refetchUserAbout]);

  // Fonction principale pour vérifier les permissions
  const hasPermission = (permissionInput: string | string[] | Role | Role[]): boolean => {
    // Si l'utilisateur est admin ou a un rôle de management, retourner true
    if (user?.roles?.includes('ROLE_ADMIN') || 
        user?.roles?.includes('ROLE_SUPER_ADMIN') || 
        user?.roles?.some((role: any) => role.startsWith('ROLE_') && role.endsWith('_MANAGEMENT'))) {
      return true;
    }
    
    // Si aucune permission n'est requise, retourner true
    if (!permissionInput) return true;

    // Convertir l'entrée en tableau de chaînes
    const permissions = Array.isArray(permissionInput)
      ? permissionInput.map(p => p.toString())
      : [permissionInput.toString()];

    if (!permissions.length) return true;

    // Vérifier dans toutes les sources possibles de permissions
    return permissions.some(permission =>
      // Vérifier dans les rôles utilisateur
      user?.roles?.includes(permission) ||
      // Vérifier dans les permissions du profil du membre
      member?.profile?.permissions?.includes(permission) ||
      // Vérifier dans les permissions directes du membre
      member?.permissions?.includes(permission)
    );
  };

  // Vérifier si l'utilisateur a au moins une des permissions spécifiées
  const hasAnyPermission = (permissions: (string | Role)[]): boolean => {
    return permissions.some(permission => hasPermission(permission));
  };

  // Vérifier si l'utilisateur a toutes les permissions spécifiées
  const hasAllPermissions = (permissions: (string | Role)[]): boolean => {
    return permissions.every(permission => hasPermission(permission));
  };

  // Implémentation de hasRole en termes de hasPermission
  const hasRole = (role: Role): boolean => {
    return hasPermission(role);
  };

  // Implémentation de hasAnyRole en termes de hasAnyPermission
  const hasAnyRole = (roles: Role[]): boolean => {
    return hasAnyPermission(roles);
  };

  // Implémentation de hasAllRoles en termes de hasAllPermissions
  const hasAllRoles = (roles: Role[]): boolean => {
    return hasAllPermissions(roles);
  };

  const isAdmin = hasRole(Role.ROLE_ADMIN);
  const isSuperAdmin = hasRole(Role.ROLE_SUPER_ADMIN);

  const isEmailVerified = user?.isVerified ?? false;
  const isPhoneVerified = user?.isPhoneVerified ?? false;
  const isFullyVerified = isEmailVerified && isPhoneVerified;

  return <UseAuthReturn>{
    user,
    member,
    signOut,
    isAdmin,
    isSuperAdmin,
    hasRole,
    hasAnyRole,
    hasAllRoles,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    isLoading: isLoading || isLoadingUserAbout,
    isAuthenticated,
    isEmailVerified,
    isPhoneVerified,
    isFullyVerified,
    refreshUserData
  };
}

export default useAuth;
