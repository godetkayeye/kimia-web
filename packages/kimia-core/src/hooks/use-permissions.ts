import { useGetCurrentMemberQuery } from '@core/services/memberQuery';
import { useEffect, useState } from 'react';
import { User } from '@core/types/user';

export function usePermissions() {
    const { data: member } = useGetCurrentMemberQuery();
    const [user, setUser] = useState<User | null>(null);
    
    useEffect(() => {
        // Récupérer l'utilisateur depuis le localStorage
        if (typeof window !== 'undefined') {
            try {
                const storedUser = localStorage.getItem('kimia-user');
                if (storedUser) {
                    setUser(JSON.parse(storedUser));
                }
            } catch (error) {
                console.error('Error parsing user from localStorage:', error);
            }
        }
    }, []);

    const hasPermission = (permissionInput: string | string[]) => {
        // Si aucune permission n'est requise, retourner true
        if (!permissionInput) return true;

        // Convertir l'entrée en tableau
        const permissions = Array.isArray(permissionInput) ? permissionInput : [permissionInput];
        
        if (!permissions.length) return true;

        return permissions.some(permission => 
            user?.roles?.includes(permission) ||
            member?.profile?.permissions?.includes(permission) || 
            member?.permissions?.includes(permission)
        );
    };

    return {
        hasPermission,
        memberPermissions: member?.permissions || [],
        member,
        user
    };
}