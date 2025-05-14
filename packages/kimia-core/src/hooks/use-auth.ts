import { useRouter } from "next/navigation";
import { signOut as nextAuthSignOut } from "next-auth/react";
import { useSelector } from "react-redux";
import { User } from "@core/types/user";
import { routes } from "@core/config/routes";
import { Role } from "@core/config/enums.ts";

interface UseAuthReturn {
  user: User | null;
  signOut: () => Promise<void>;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  hasRole: (role: Role) => boolean;
  hasAnyRole: (roles: Role[]) => boolean;
  hasAllRoles: (roles: Role[]) => boolean;
  isLoading: boolean;
  isAuthenticated: boolean;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isFullyVerified: boolean;
}

function useAuth(): UseAuthReturn {
  const { user, isLoading, isAuthenticated } = useSelector((state: any) => state.user);
  const router = useRouter();

  const signOut = async () => {
    await nextAuthSignOut();
    router.push(routes.auth.login);
  };

  const hasRole = (role: Role): boolean => {
    return user?.roles?.includes(role) ?? false;
  };

  const hasAnyRole = (roles: Role[]): boolean => {
    return roles.some(role => hasRole(role));
  };

  const hasAllRoles = (roles: Role[]): boolean => {
    return roles.every(role => hasRole(role));
  };

  const isAdmin = hasRole(Role.ROLE_ADMIN);
  const isSuperAdmin = hasRole(Role.ROLE_SUPER_ADMIN);

  const isEmailVerified = user?.isVerified ?? false;
  const isPhoneVerified = user?.isPhoneVerified ?? false;
  const isFullyVerified = isEmailVerified && isPhoneVerified;

  return {
    user,
    signOut,
    isAdmin,
    isSuperAdmin,
    hasRole,
    hasAnyRole,
    hasAllRoles,
    isLoading,
    isAuthenticated,
    isEmailVerified,
    isPhoneVerified,
    isFullyVerified
  };
}

export default useAuth;
