import cn from '@core/utils/class-names';
import SimpleBar from '@core/ui/simplebar';
import {routes} from "@/config/routes.ts";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {Text} from 'rizzui';
import {useSession} from "next-auth/react";

interface NavProps {
    className?: string;
    id: number;
}

export default function DocumentNav({className, id}: NavProps) {
    const pathname = usePathname();
    const {data: session} = useSession();
    const menuItems = [
        {
            label: 'Informations',
            value: `${routes.documents.view(id)}`,
            permissions: ["ROLE_DOCUMENT_DETAILS"]
        },
        {
            label: 'Activités',
            value: `${routes.documents.activity(id)}`,
            permissions: ["ROLE_ACTIVITY_LIST"]
        },
        {
            label: 'Commentaires',
            value: `${routes.documents.comment(id)}`,
            permissions: ["ROLE_COMMENT_LIST"]
        },
        {
            label: 'Assignations',
            value: `${routes.documents.assignation(id)}`,
            permissions: ["ROLE_ASSIGNMENT_LIST"]
        }
    ];

    return (
        <div
            className={cn(
                'sticky top-[68px] z-20 border-b border-gray-300 bg-white py-0 font-medium text-gray-500 @2xl:top-[72px] dark:bg-gray-50 2xl:top-20',
                className
            )}
        >
            <SimpleBar>
                <div className="inline-grid grid-flow-col gap-2">
                    {menuItems.map((menu, idx) => {
                        if (menu.permissions.length > 0 && !menu.permissions.some(role => session?.user?.roles?.includes(role)))
                            return null

                        return (
                            <Link
                                href={menu.value as string}
                                key={`menu-${idx}`}
                                className={cn(
                                    'group relative cursor-pointer whitespace-nowrap py-2.5 font-medium text-gray-500 before:absolute before:bottom-0 before:left-0 before:z-[1] before:h-0.5 before:bg-gray-1000 before:transition-all hover:text-gray-900',
                                    menu.value.toLowerCase() === pathname.toLowerCase()
                                        ? 'before:visible before:w-full before:opacity-100'
                                        : 'before:invisible before:w-0 before:opacity-0'
                                )}
                            >
                                <Text
                                    as="span"
                                    className="inline-flex rounded-md px-2.5 py-1.5 font-medium transition-all duration-200 group-hover:bg-gray-100/70"
                                >
                                    {menu.label}
                                </Text>
                            </Link>
                        )
                    })}
                </div>
            </SimpleBar>
        </div>
    );
}
