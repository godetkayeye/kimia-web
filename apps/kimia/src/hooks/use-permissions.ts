
import { useSession } from 'next-auth/react';
import currentProject from "@/services/project";
import { useGetCurrentMemberQuery } from '@/services/membersQuery';


export function usePermissions() {
    const { data: session } = useSession();
    const project = currentProject;
    const { data: member } = useGetCurrentMemberQuery("");

    const hasPermission = (permissions: string[]) => {
        if (!permissions.length) return true;
        return permissions.some(permission => 
            session?.user?.roles?.includes(permission) ||
            member?.profile?.permissions?.includes(permission) || 
            member?.permissions?.includes(permission)
        );
    };

    return {
        hasPermission,
        project,
        memberPermissions: member?.permissions || []
    };
}