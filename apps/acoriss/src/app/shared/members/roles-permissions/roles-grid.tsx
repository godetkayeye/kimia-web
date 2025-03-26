'use client'

import RoleCard from '@/app/shared/roles-permissions/role-card';
import cn from '@core/utils/class-names';
import {useGetRolesQuery} from "@/services/roleQuery.ts";

interface RolesGridProps {
    className?: string;
    gridClassName?: string;
}

export default function RolesGrid({className, gridClassName}: RolesGridProps) {
    const {data, isLoading, error} = useGetRolesQuery({});

    return (
        <div className={cn('@container', className)}>
            <div
                className={cn(
                    'grid grid-cols-1 gap-6 @[36.65rem]:grid-cols-2 @[56rem]:grid-cols-3 @[78.5rem]:grid-cols-4 @[100rem]:grid-cols-5',
                    gridClassName
                )}
            >
                {!isLoading && data.map((role: any, idx) => (
                    <RoleCard key={idx} id={role.id} role={role}/>
                ))}
            </div>
        </div>
    );
}
