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
        name: 'menu.departments.title',
        href: '#',
        icon: <PiBriefcaseDuotone/>,
        permissions: ["ROLE_DEPARTMENT_LIST", "ROLE_DEPARTMENT_ACTION_LIST"],
        dropdownItems: [
            {
                name: 'common.text-list',
                href: routes.departments.list,
                badge: '',
                permissions: ["ROLE_DEPARTMENT_LIST"],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'menu.departments.create',
                href: routes.departments.create,
                badge: '',
                permissions: ["ROLE_DEPARTMENT_CREATE"],
                icon: <PiUser/>,
            },
            {
                name: 'menu.departments.types',
                href: routes.departments.types.list,
                badge: '',
                permissions: ["ROLE_DEPARTMENT_TYPE_LIST"],
                icon: <PiChatsDuotone/>,
            },
            {
                name: 'menu.departments.actions',
                href: routes.departments.actions.list,
                badge: '',
                permissions: ["ROLE_DEPARTMENT_ACTION_LIST"],
                icon: <PiChatsDuotone/>,
            },
            {
                name: 'menu.departments.workflows',
                href: routes.departments.workflows.list,
                badge: '',
                permissions: ["ROLE_DEPARTMENT_WORKFLOW_LIST"],
                icon: <PiChatsDuotone/>,
            },
            {
                name: 'menu.departments.create_workflow',
                href: routes.departments.workflows.create,
                badge: '',
                permissions: ["ROLE_DEPARTMENT_WORKFLOW_CREATE"],
                icon: <PiChatsDuotone/>,
            },
        ],
    },
    {
        name: 'menu.articles.title',
        href: '#',
        icon: <PiShoppingBag/>,
        permissions: ["ROLE_ARTICLE_LIST", "ROLE_CATEGORY_LIST"],
        dropdownItems: [
            {
                name: 'common.text-list',
                href: routes.articles.list,
                badge: '',
                permissions: ["ROLE_ARTICLE_LIST"],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'menu.articles.categories',
                href: routes.articles.categories.list,
                badge: '',
                permissions: ["ROLE_ARTICLE_CATEGORY_LIST"],
                icon: <PiChatsDuotone/>,
            },
        ],
    },
    {
        name: 'menu.orders.title',
        href: '#',
        icon: <PiShoppingCart/>,
        permissions: ["ROLE_ORDER_LIST"],
        dropdownItems: [
            {
                name: 'common.text-list',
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
        name: "menu.hr.title",
        href: '#',
        icon: <PiUsersDuotone/>,
        permissions: ["ROLE_MEMBER_LIST", "ROLE_PROFILE_LIST", "ROLE_MEMBER_INVITE"],
        dropdownItems: [
            {
                name: 'menu.hr.members',
                href: routes.members.list,
                badge: '',
                permissions: ["ROLE_MEMBER_LIST"],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'menu.hr.invitations',
                href: routes.members.invitations,
                badge: '',
                permissions: ["ROLE_MEMBER_INVITE"],
                icon: <PiChatsDuotone/>,
            },
            {
                name: 'menu.hr.profiles',
                href: routes.members.profiles.list,
                badge: '',
                permissions: ["ROLE_PROFILE_LIST"],
                icon: <PiChatsDuotone/>,
            },
        ],
    },
    {
        name: 'menu.planning.title',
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
        name: 'menu.finance.title',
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
                name: 'menu.finance.reports',
                href: routes.financial.report,
                badge: '',
                permissions: ["ROLE_FINANCE_REPORT_VIEW"],
                icon: <PiChartBarDuotone/>,
            },
            {
                name: 'menu.finance.boxes',
                href: routes.financial.boxes.list,
                badge: '',
                permissions: ["ROLE_BOX_LIST"],
                icon: <PiFileTextDuotone/>,
            },
            {
                name: 'menu.finance.operations',
                href: routes.financial.boxes.operation.list,
                badge: '',
                permissions: ["ROLE_BOX_OPERATION_LIST"],
                icon: <PiFileTextDuotone/>,
            },
            {
                name: 'menu.finance.invoices',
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
        name: 'menu.analytics.title',
        href: routes.analytics,
        icon: <PiChartBarDuotone/>,
        permissions: [
            "ROLE_FINANCE_VIEW",
        ],
    },
    {
        name: 'menu.tickets.title',
        href: '#',
        icon: <PiTicket/>,
        permissions: ['ROLE_CUSTOMER_LIST'],
        dropdownItems: [
            {
                name: 'menu.tickets.list',
                href: routes.tickets.list,
                badge: '',
                permissions: [],
                icon: <PiArchiveDuotone/>,
            },
            {
                name: 'menu.tickets.cards',
                href: routes.cards.list,
                badge: '',
                permissions: [],
                icon: <PiWrenchDuotone/>,
            }
        ],
    },
    {
        name: 'menu.subscriptions.title',
        href: '#',
        icon: <PiWallet/>,
        permissions: ['ROLE_ADMIN'],
        dropdownItems: [
            {
                name: 'common.text-list',
                href: routes.equipment.list,
                badge: '',
                permissions: [],
                icon: <PiArchiveDuotone/>,
            },
            {
                name: 'menu.subscriptions.plans',
                href: routes.equipment.maintenance,
                badge: '',
                permissions: [],
                icon: <PiWrenchDuotone/>,
            }
        ],
    },
    {
        name: 'menu.users.title',
        href: '#',
        icon: <PiUsers/>,
        permissions: ["ROLE_ADMIN"],
        dropdownItems: [
            {
                name: 'common.text-list',
                href: routes.equipment.list,
                badge: '',
                permissions: ["ROLE_USER_LIST"],
                icon: <PiArchiveDuotone/>,
            }
        ],
    },
    {
        name: 'menu.locations.title',
        href: '#',
        icon: <PiMapPinDuotone/>,
        permissions: ["ROLE_ZONE_LIST", "ROLE_ZONE_ACCESS_LIST", "ROLE_ZONE_ACCESS_CREATE", "ROLE_ZONE_ACCESS_DELETE"],
        dropdownItems: [
            {
                name: 'menu.locations.zones',
                href: routes.zones.list,
                badge: '',
                permissions: ["ROLE_ZONE_LIST"],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'menu.locations.access',
                href: routes.zones.access.list,
                badge: '',
                permissions: ["ROLE_ZONE_ACCESS_LIST"],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'menu.locations.add_access',
                href: routes.zones.access.create,
                badge: '',
                permissions: ["ROLE_ZONE_ACCESS_CREATE"],
                icon: <PiUser/>,
            },
            {
                name: 'menu.locations.addresses',
                href: routes.zones.addresses.list,
                badge: '',
                permissions: ["ROLE_ADDRESS_LIST"],
                icon: <PiMapPinDuotone/>,
            },
            {
                name: 'menu.locations.create_address',
                href: routes.zones.addresses.create,
                badge: '',
                permissions: ["ROLE_ADDRESS_CREATE"],
                icon: <PiMapPinDuotone/>,
            }
        ],
    },
];

