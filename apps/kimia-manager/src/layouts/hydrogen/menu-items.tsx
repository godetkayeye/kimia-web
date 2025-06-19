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
    PiShoppingCart, PiStorefront, PiHouse, PiTicket,
    PiMapPinDuotone
} from 'react-icons/pi';
import {routes} from "@core/config/routes";

type MenuItem = {
    name: string;
    href?: string;
    icon?: any;
    onlyOnSelf?: boolean;
    permissions: string[];
    dropdownItems?: MenuItem[];
    badge?: string;
}

export const menuItems: MenuItem[] = [
    {
        name: "layout.sidebar-menu-home",
        onlyOnSelf: true,
        permissions: [],
    },
    {
        name: "layout.sidebar-menu-dashboard",
        href: routes.organizations.dashboard,
        icon: <PiHouse/>,
        permissions: [],
    },
    {
        name: 'Départements',
        href: '#',
        icon: <PiBriefcaseDuotone/>,
        permissions: ["ROLE_DEPARTMENT_LIST", "ROLE_DEPARTMENT_ACTION_LIST"],
        dropdownItems: [
            {
                name: 'Liste',
                href: routes.departments.list,
                badge: '',
                permissions: ["ROLE_DEPARTMENT_LIST"],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'Créer un département',
                href: routes.departments.create,
                badge: '',
                permissions: ["ROLE_DEPARTMENT_CREATE"],
                icon: <PiUser/>,
            },
            {
                name: 'Types de département',
                href: routes.departments.types.list,
                badge: '',
                permissions: ["ROLE_DEPARTMENT_TYPE_LIST"],
                icon: <PiChatsDuotone/>,
            },
            {
                name: 'Actions',
                href: routes.departments.actions.list,
                badge: '',
                permissions: ["ROLE_DEPARTMENT_ACTION_LIST"],
                icon: <PiChatsDuotone/>,
            },
            {
                name: 'Workflows',
                href: routes.departments.workflows.list,
                badge: '',
                permissions: ["ROLE_DEPARTMENT_WORKFLOW_LIST"],
                icon: <PiChatsDuotone/>,
            },
            {
                name: 'Créer un workflow',
                href: routes.departments.workflows.create,
                badge: '',
                permissions: ["ROLE_DEPARTMENT_WORKFLOW_CREATE"],
                icon: <PiChatsDuotone/>,
            },
        ],
    },
    {
        name: 'Articles',
        href: '#',
        icon: <PiShoppingBag/>,
        permissions: ["ROLE_ARTICLE_LIST", "ROLE_CATEGORY_LIST"],
        dropdownItems: [
            {
                name: 'Liste',
                href: routes.articles.list,
                badge: '',
                permissions: ["ROLE_ARTICLE_LIST"],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'Catégories',
                href: routes.articles.categories.list,
                badge: '',
                permissions: ["ROLE_ARTICLE_CATEGORY_LIST"],
                icon: <PiChatsDuotone/>,
            },
        ],
    },
    {
        name: 'Commandes',
        href: '#',
        icon: <PiShoppingCart/>,
        permissions: ["ROLE_ORDER_LIST"],
        dropdownItems: [
            {
                name: 'Liste',
                href: routes.orders.list,
                badge: '',
                permissions: ["ROLE_ORDER_LIST"],
                icon: <PiUserListDuotone/>,
            },
        ],
    },
    {
        name: 'pos.title',
        href: routes.pos.index,
        icon: <PiStorefront/>,

        permissions: ["ROLE_POS_ACCESS"],
    },
    {
        name: "Ressources humaines",
        href: '#',
        icon: <PiUsersDuotone/>,

        permissions: ["ROLE_MEMBER_LIST", "ROLE_PROFILE_LIST", "ROLE_MEMBER_INVITE"],
        dropdownItems: [
            {
                name: 'Membres',
                href: routes.members.list,
                badge: '',

                permissions: ["ROLE_MEMBER_LIST"],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'Invitations',
                href: routes.members.invitations,
                badge: '',

                permissions: ["ROLE_MEMBER_INVITE"],
                icon: <PiChatsDuotone/>,
            },
            {
                name: 'Profiles et permissions',
                href: routes.members.profiles.list,
                badge: '',
                permissions: ["ROLE_PROFILE_LIST"],
                icon: <PiChatsDuotone/>,
            },
        ],
    },
    {
        name: 'Planning',
        href: routes.planning.calendar.all,
        icon: <PiCalendarDots/>,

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

                permissions: ["ROLE_FINANCE_REPORT_VIEW"],
                icon: <PiChartBarDuotone/>,
            },
            {
                name: 'Gestions des caisses',
                href: routes.financial.boxes.list,
                badge: '',

                permissions: ["ROLE_BOX_LIST"],
                icon: <PiFileTextDuotone/>,
            },
            {
                name: 'Opérations des caisses',
                href: routes.financial.boxes.operation.list,
                badge: '',

                permissions: ["ROLE_BOX_OPERATION_LIST"],
                icon: <PiFileTextDuotone/>,
            },
            {
                name: 'Factures',
                href: routes.financial.invoices.list,
                badge: '',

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

        permissions: [
            "ROLE_FINANCE_VIEW",
        ],
    },
    {
        name: 'Billeterie',
        href: '#',
        icon: <PiTicket/>,

        permissions: ['ROLE_CUSTOMER_LIST'],
        dropdownItems: [
            {
                name: 'Liste de billets',
                href: routes.tickets.list,
                badge: '',
                permissions: [],
                icon: <PiArchiveDuotone/>,
            },
            {
                name: 'Liste de carte',
                href: routes.cards.list,
                badge: '',
                permissions: [],
                icon: <PiWrenchDuotone/>,
            }
        ],
    },
    {
        name: 'Abonnements',
        href: '#',
        icon: <PiWallet/>,

        permissions: ['ROLE_ADMIN'],
        dropdownItems: [
            {
                name: 'Liste',
                href: routes.equipment.list,
                badge: '',
                permissions: [],
                icon: <PiArchiveDuotone/>,
            },
            {
                name: 'Plans',
                href: routes.equipment.maintenance,
                badge: '',
                permissions: [],
                icon: <PiWrenchDuotone/>,
            }
        ],
    },
    {
        name: 'Utilisateurs',
        href: '#',
        icon: <PiUsers/>,
        permissions: ["ROLE_ADMIN"],
        dropdownItems: [
            {
                name: 'Liste',
                href: routes.equipment.list,
                badge: '',
                permissions: ["ROLE_USER_LIST"],
                icon: <PiArchiveDuotone/>,
            }
        ],
    },
    {
        name: 'Contrôles accès & zones',
        href: '#',
        icon: <PiMapPinDuotone/>,
        permissions: ["ROLE_ZONE_LIST", "ROLE_ZONE_ACCESS_LIST", "ROLE_ZONE_ACCESS_CREATE", "ROLE_ZONE_ACCESS_DELETE"],
        dropdownItems: [
            {
                name: 'Liste des zones',
                href: routes.zones.list,
                badge: '',
                permissions: ["ROLE_ZONE_LIST"],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'Accès aux zones',
                href: routes.zones.access.list,
                badge: '',
                permissions: ["ROLE_ZONE_ACCESS_LIST"],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'Ajouter un accès',
                href: routes.zones.access.create,
                badge: '',
                permissions: ["ROLE_ZONE_ACCESS_CREATE"],
                icon: <PiUser/>,
            },
            {
                name: "Liste des adresses",
                href: routes.zones.addresses.list,
                badge: '',
                permissions: ["ROLE_ADDRESS_LIST"],
                icon: <PiMapPinDuotone/>,
            },
            {
                name: "Créer une adresse",
                href: routes.zones.addresses.create,
                badge: '',
                permissions: ["ROLE_ADDRESS_CREATE"],
                icon: <PiMapPinDuotone/>,
            }
        ],
    },
];

