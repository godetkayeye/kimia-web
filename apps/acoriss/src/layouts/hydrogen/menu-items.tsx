import {
    PiBriefcaseDuotone,
    PiCalendarDots,
    PiChartBarDuotone,
    PiCurrencyCircleDollarDuotone,
    PiHardHat,
    PiPackageDuotone,
    PiShapesDuotone,
    PiUsersDuotone,
    PiClockDuotone,
    PiClipboardTextDuotone,
    PiStackDuotone,
    PiArchiveDuotone,
    PiWrenchDuotone,
    PiFileTextDuotone,
    PiChatsDuotone,
    PiUserListDuotone,
    PiUser,
    PiWallet,
    PiUsers,
    PiShoppingBag,
    PiShoppingCart, PiTerminal, PiShoppingCartThin, PiStorefront
} from 'react-icons/pi';
import {routes} from "@/config/routes.ts";

type MenuItem = {
    name: string;
    href?: string;
    icon?: any;
    requiresProject?: boolean;
    onlyOnSelf?: boolean;
    permissions: string[];
    dropdownItems?: MenuItem[];
    badge?: string;
}

export const menuItems: MenuItem[] = [
    {
        name: 'Menu',
        requiresProject: false,
        permissions: [],
    },
    {
        name: 'Mon tableau de bord',
        href: routes.self.index,
        icon: <PiUser/>,
        requiresProject: false,
        onlyOnSelf: true,
        permissions: [],
    },
    {
        name: 'Tableau de bord',
        href: routes.project.dashboard,
        icon: <PiBriefcaseDuotone/>,
        requiresProject: true,
        permissions: [],
    },
    {
        name: 'Articles',
        href: '#',
        icon: <PiShoppingBag/>,
        requiresProject: false,
        permissions: ["ROLE_ARTICLE_LIST", "ROLE_CATEGORY_LIST"],
        dropdownItems: [
            {
                name: 'Liste',
                href: routes.articles.list,
                badge: '',
                requiresProject: false,
                permissions: ["ROLE_ARTICLE_LIST"],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'Catégories',
                href: routes.categories.list,
                badge: '',
                requiresProject: false,
                permissions: ["ROLE_CATEGORY_LIST"],
                icon: <PiChatsDuotone/>,
            },
        ],
    },
    {
        name: 'Commandes',
        href: '#',
        icon: <PiShoppingCart/>,
        requiresProject: false,
        permissions: ["ROLE_ORDER_LIST"],
        dropdownItems: [
            {
                name: 'Liste',
                href: routes.orders.list,
                badge: '',
                requiresProject: false,
                permissions: ["ROLE_ORDER_LIST"],
                icon: <PiUserListDuotone/>,
            },
        ],
    },
    {
        name: 'Point de vente',
        href: routes.pos.index,
        icon: <PiStorefront/>,
        requiresProject: true,
        permissions: ["ROLE_POS_ACCESS"],
    },
    {
        name: "Ressources humaines",
        href: '#',
        icon: <PiUsersDuotone/>,
        requiresProject: false,
        permissions: ["ROLE_MEMBER_LIST", "ROLE_PROFILE_LIST", "ROLE_MEMBER_INVITE"],
        dropdownItems: [
            {
                name: 'Membres',
                href: routes.members.list,
                badge: '',
                requiresProject: false,
                permissions: ["ROLE_MEMBER_LIST"],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'Invitations',
                href: routes.members.invitations,
                badge: '',
                requiresProject: false,
                permissions: ["ROLE_MEMBER_INVITE"],
                icon: <PiChatsDuotone/>,
            },
            {
                name: 'Profiles et permissions',
                href: routes.members.profiles.list,
                badge: '',
                requiresProject: false,
                permissions: ["ROLE_PROFILE_LIST"],
                icon: <PiChatsDuotone/>,
            },
        ],
    },
    {
        name: 'Planning',
        href: routes.planning.calendar.all,
        icon: <PiCalendarDots/>,
        requiresProject: true,
        permissions: [
            'ROLE_PLANNING_LIST', 
            'ROLE_PLANNING_CREATE', 
            'ROLE_PLANNING_UPDATE', 
            'ROLE_PLANNING_DELETE'
        ],
    },
    {
        name: 'Finance',
        href: '#',
        icon: <PiCurrencyCircleDollarDuotone/>,
        requiresProject: true,
        permissions: [
            "ROLE_FINANCE_VIEW",
            "ROLE_BOX_LIST",
            "ROLE_BOX_OPERATION_LIST",
            "ROLE_INVOICE_LIST"
        ],
        dropdownItems: [
            {
                name: 'Rapports financiers',
                href: routes.financial.report,
                badge: '',
                requiresProject: true,
                permissions: ["ROLE_FINANCE_REPORT_VIEW"],
                icon: <PiChartBarDuotone/>,
            },
            {
                name: 'Gestions des caisses',
                href: routes.financial.boxes.list,
                badge: '',
                requiresProject: true,
                permissions: ["ROLE_BOX_LIST"],
                icon: <PiFileTextDuotone/>,
            },
            {
                name: 'Opérations des caisses',
                href: routes.financial.boxes.operation.list,
                badge: '',
                requiresProject: true,
                permissions: ["ROLE_BOX_OPERATION_LIST"],
                icon: <PiFileTextDuotone/>,
            },
            {
                name: 'Factures',
                href: routes.financial.invoices.list,
                badge: '',
                requiresProject: true,
                permissions: [
                    "ROLE_INVOICE_LIST",
                    "ROLE_INVOICE_CREATE",
                    "ROLE_INVOICE_UPDATE",
                    "ROLE_INVOICE_DELETE"
                ],
                icon: <PiFileTextDuotone/>,
            },
        ],
    },
    {
        name: 'Analyse de données',
        href: routes.analytics,
        icon: <PiChartBarDuotone/>,
        requiresProject: true,
        permissions: [
            "ROLE_FINANCE_VIEW",
        ],
    },
    {
        name: 'Abonnements',
        href: '#',
        icon: <PiWallet/>,
        requiresProject: false,
        permissions: ['ROLE_ADMIN'],
        dropdownItems: [
            {
                name: 'Liste',
                href: routes.equipment.list,
                badge: '',
                requiresProject: false,
                permissions: [],
                icon: <PiArchiveDuotone/>,
            },
            {
                name: 'Plans',
                href: routes.equipment.maintenance,
                badge: '',
                requiresProject: false,
                permissions: [],
                icon: <PiWrenchDuotone/>,
            }
        ],
    },
    {
        name: 'Utilisateurs',
        href: '#',
        icon: <PiUsers/>,
        requiresProject: false,
        permissions: ["ROLE_ADMIN"],
        dropdownItems: [
            {
                name: 'Liste',
                href: routes.equipment.list,
                badge: '',
                requiresProject: false,
                permissions: ["ROLE_USER_LIST"],
                icon: <PiArchiveDuotone/>,
            }
        ],
    },
];
