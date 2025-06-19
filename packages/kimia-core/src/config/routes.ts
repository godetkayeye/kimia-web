//import { routing } from "@/i18n/routing";

// Utility function to add locale to path
//export function withLocale(path: string, locale: string = routing.defaultLocale) {
export function withLocale(path: string, locale: string = "") {
    if (!path || !locale) return path;
    if (path?.startsWith('/api')) return path;
    if (path?.startsWith(`/${locale}/`)) return path;
    return `/${locale}${path}`;
}

// Routes configuration
export const routes = {
    auth: {
        login: "/login",
        register: "/register",
        otp: "/auth/otp",
        forgotPassword: "/auth/forgot-password",
        resetPassword: "/auth/reset-password",
        verifyEmail: "/auth/verify-email",
        verifyEmailSuccess: "/auth/verify-email-success",
        verifyEmailFailed: "/auth/verify-email-failed",
        verifyEmailResend: "/auth/verify-email-resend",
        verifyEmailResendSuccess: "/auth/verify-email-resend-success",
        verifyEmailResendFailed: "/auth/verify-email-resend-failed",
        verifyPhone: "/auth/verify-phone",
        verifyPhoneSuccess: "/auth/verify-phone-success",
        verifyPhoneFailed: "/auth/verify-phone-failed",
        verifyPhoneResend: "/auth/verify-phone-resend",
        verifyPhoneResendSuccess: "/auth/verify-phone-resend-success",
        verifyPhoneResendFailed: "/auth/verify-phone-resend-failed",
    },
    self: {
        index: "/self",
        profile: "/self/profile",
        settings: "/self/settings",
        create: {
            organization: "/self/create/organization",
        },
    },
    project: {
        dashboard: "/app/dashboard",
        list: "/app/projects",
        create: "/app/project/create",
    },
    organizations: {
        dashboard: "/app",
        create: "/app/organizations/create",
        settings: {
            general: `/app/settings`,
            theme: `/app/settings/theme`,
            schedules: `/app/settings/schedules`,
            billing: `/app/settings/billing`,
            notifications: `/app/settings/notifications`,
            integrations: `/app/settings/integrations`,
            devices: `/app/settings/devices`,
            currencies: `/app/settings/currencies`,
        },
    },
    departments: {
        list: "/app/departments/list",
        create: "/app/departments/create",
        view: (id: string) => `/app/departments/${id}`,
        edit: (id: string) => `/app/departments/${id}/edit`,

        actions: {
            list: "/app/departments/actions/list",
            create: "/app/departments/actions/create",
            view: (id: string) => `/app/departments/actions/${id}`,
            edit: (id: string) => `/app/departments/actions/${id}/edit`,
        },
        workflows: {
            list: "/app/departments/workflows/list",
            create: "/app/departments/workflows/create",
            view: (id: string) => `/app/departments/workflows/${id}`,
            edit: (id: string) => `/app/departments/workflows/${id}/edit`,
        },
        types: {
            list: "/app/departments/types/list",
            create: "/app/departments/types/create",
            view: (id: string) => `/app/departments/types/${id}`,
            edit: (id: string) => `/app/departments/types/${id}/edit`,
        },
    },
    zones: {
        list: "/app/zones/list",
        create: "/app/zones/create",
        view: (id: string) => `/app/zones/${id}`,
        edit: (id: string) => `/app/zones/${id}/edit`,
        upload: "/app/zones/upload",

        access: {
            list: "/app/zones/access/list",
            create: "/app/zones/access/create",
            view: (id: string) => `/app/zones/access/${id}`,
            edit: (id: string) => `/app/zones/access/${id}/edit`,
        },
        addresses: {
            list: "/app/zones/addresses/list",
            create: "/app/zones/addresses/create",
            view: (id: string) => `/app/zones/addresses/${id}`,
            edit: (id: string) => `/app/zones/addresses/${id}/edit`,
        },
    },
    tasks: {
        overview: "/app/tasks",
        list: "/app/tasks/list",
        board: "/app/tasks/board",
        timeline: "/app/tasks/timeline",
        create: "/app/tasks/create",
        view: (id: string) => `/app/tasks/${id}`,
    },
    orders: {
        list: "/app/orders",
        employee: "/app/orders/employee",
        cancelled: "/app/orders/cancelled",
        create: "/app/orders/create",
        view: (id: string) => `/app/orders/${id}`,
        edit: (id: string) => `/app/orders/${id}/edit`,
    },
    quotation: {
        list: "/app/quotations/list",
        create: "/app/quotations/create",
        view: (id: string) => `/quotations/${id}`,
    },
    financial: {
        dashboard: "/app/financial",
        costs: "/app/financial/costs",
        report: "/app/financial/report",
        invoices: {
            list: "/app/financial/invoices",
            builder: "/app/financial/invoice/builder",
            create: "/app/financial/invoices/create",
            details: (id: string) => `/app/financial/invoices/${id}`,
            edit: (id: string) => `/app/financial/invoices/${id}/edit`,
        },
        boxes: {
            list: "/app/financial/boxes",
            create: "/app/financial/boxes/create",
            operation: {
                list: "/app/financial/boxes/operations",
                create: "/app/financial/boxes/operations/create",
                view: (id: string | number) => `/app/financial/boxes/operations${id}`,
                edit: (id: string | number) => `/app/financial/boxes/operations${id}/edit`,
            },
            view: (id: string | number) => `/app/financial/boxes/${id}`,
            edit: (id: string | number) => `/app/financial/boxes/${id}/edit`,
        },
    },
    articles: {
        list: "/app/articles",
        create: "/app/articles/create",
        upload: "/app/articles/upload",
        view: (id: string | number) => `/app/articles/${id}`,
        edit: (id: string | number) => `/app/articles/${id}/edit`,
        
        categories: {
            list: "/app/articles/categories",
            create: "/app/articles/categories/create",
            upload: "/app/articles/categories/upload",
            view: (id: string | number) => `/app/articles/categories/${id}`,
            edit: (id: string | number) => `/app/articles/categories/${id}/edit`,
        },
    },
    materials: {
        dashboard: "/app/materials",
        list: "/app/materials/list",
        supply: "/app/materials/supply",
        create: "/app/materials/create",
        view: (id: string | number, locale?: string) => withLocale(`/app/materials/${id}`, locale),
        edit: (id: string | number, locale?: string) => withLocale(`/app/materials/${id}/edit`, locale),
    },
    equipment: {
        list: "/app/equipments",
        maintenance: "/app/equipments/maintenance",
    },
    planning: {
        dashboard: "/app/planning/dashboard",
        create: `/app/planning/create`,
        calendar: {
            all: `/app/planning`,
            meeting: `/app/planning/meeting`,
            mission: `/app/planning/mission`,
            appointment: `/app/planning/appointment`,
            event: `/app/planning/event`,
        },
    },
    devis: {
        dashboard: "/app/devis",
        create: "/app/devis/create",
        view: (id: string | number, locale?: string) => withLocale(`/app/devis/${id}`, locale),
        edit: (id: string | number, locale?: string) => withLocale(`/app/devis/${id}/edit`, locale),
    },
    members: {
        list: "/app/members/list",
        invitations: "/app/members/invitations",
        chat: "/app/members/chat",
        create: "/app/members/create",
        view: (id: string, locale?: string) => withLocale(`/app/members/${id}`, locale),
        edit: (id: string | number, locale?: string) => withLocale(`/app/members/${id}/edit`, locale),
        profiles: {
            list: "/app/members/roles/list",
            create: "/app/members/profiles/create",
            view: (id: string | number, locale?: string) => withLocale(`/app/members/profiles/${id}`, locale),
            edit: (id: string | number, locale?: string) => withLocale(`/app/members/profiles/${id}/edit`, locale),
            permissions: "/app/members/profiles/permissions"
        }
    },
    cards: {
        root: '/app/cards/list',
        list: '/app/cards/list',
        create: '/app/cards/create',
        view: (id: string) => `/app/cards/${id}`,
        edit: (id: string) => `/app/cards/${id}/edit`,
        generate: (id: string) => `/app/cards/${id}/generate`,
        designs: {
            root: '/app/cards/designs',
            create: '/app/cards/designs/create',
            edit: (id: string) => `/app/cards/designs/${id}/edit`,
        },
        types: {
            root: '/app/cards/types',
            create: '/app/cards/types/create',
            edit: (id: string) => `/app/cards/types/${id}/edit`,
        },
    },
    tickets: {
        list: "/app/tickets/list",
        create: "/app/tickets/create",
        view: (id: string) => `/app/tickets/${id}`,
        edit: (id: string) => `/app/tickets/${id}/edit`,
    },
    eCommerce: {
        dashboard: "/ecommerce",
        products: "/ecommerce/products",
        createProduct: "/ecommerce/products/create",
        productDetails: (slug: string) => `/ecommerce/products/${slug}`,
        ediProduct: (slug: string) => `/ecommerce/products/${slug}/edit`,
        categories: "/ecommerce/categories",
        createCategory: "/ecommerce/categories/create",
        editCategory: (id: string) => `/ecommerce/categories/${id}/edit`,
        orders: "/ecommerce/orders",
        createOrder: "/ecommerce/orders/create",
        orderDetails: (id: string) => `/ecommerce/orders/${id}`,
        editOrder: (id: string) => `/ecommerce/orders/${id}/edit`,
        reviews: "/ecommerce/reviews",
        shop: "/ecommerce/shop",
        cart: "/ecommerce/cart",
        checkout: "/ecommerce/checkout",
        trackingId: (id: string) => `/ecommerce/tracking/${id}`,
    },
    searchAndFilter: {
        realEstate: "/search/real-estate",
        nft: "/search/nft",
        flight: "/search/flight",
    },
    support: {
        dashboard: "/support",
        inbox: "/support/inbox",
        supportCategory: (category: string) => `/support/inbox/${category}`,
        messageDetails: (id: string) => `/support/inbox/${id}`,
        snippets: "/support/snippets",
        createSnippet: "/support/snippets/create",
        viewSnippet: (id: string) => `/support/snippets/${id}`,
        editSnippet: (id: string) => `/support/snippets/${id}/edit`,
        templates: "/support/templates",
        createTemplate: "/support/templates/create",
        viewTemplate: (id: string) => `/support/templates/${id}`,
        editTemplate: (id: string) => `/support/templates/${id}/edit`,
    },
    logistics: {
        dashboard: "/logistics",
        shipmentList: "/logistics/shipments",
        customerProfile: "/logistics/customer-profile",
        createShipment: "/logistics/shipments/create",
        editShipment: (id: string) => `/logistics/shipments/${id}/edit`,
        shipmentDetails: (id: string) => `/logistics/shipments/${id}`,
        tracking: (id: string) => `/logistics/tracking/${id}`,
    },
    appointment: {
        dashboard: "/app/appointment",
        appointmentList: "/app/appointment/list",
    },
    executive: {
        dashboard: "/app/executive",
    },
    jobBoard: {
        dashboard: "/app/job-board",
        jobFeed: "/app/job-board/feed",
    },
    analytics: "/app/analytics",
    file: {
        dashboard: "/app/file",
        manager: "/app/file-manager",
        upload: "/app/file-manager/upload",
        create: "/app/file-manager/create",
    },
    pos: {
        index: "/app/point-of-sale",
    },
    eventCalendar: "/event-calendar",
    rolesPermissions: "/roles-permissions",
    widgets: {
        cards: "/widgets/cards",
        icons: "/widgets/icons",
        charts: "/widgets/charts",
        maps: "/widgets/maps",
        banners: "/widgets/banners",
    },
    tables: {
        basic: "/tables/basic",
        collapsible: "/tables/collapsible",
        enhanced: "/tables/enhanced",
        pagination: "/tables/pagination",
        search: "/tables/search",
        stickyHeader: "/tables/sticky-header",
        tanTable: "/tables/tan-table",
        tanTableResizable: "/tables/tan-table-resizable",
        tanTableDnD: "/tables/tan-table-dnd",
        tanTablePinning: "/tables/tan-table-pinning",
        tanTableEnhanced: "/tables/tan-table-enhanced",
        tanTableCollapsible: "/tables/tan-table-collapsible",
    },
    multiStep: "/multi-step",
    crm: {
        dashboard: "/crm",
    },
    socialMedia: {
        dashboard: "/social-media",
    },
    imageViewer: "/image-viewer",
    emailTemplates: "/email-templates",
    welcome: "/welcome",
    comingSoon: "/coming-soon",
    accessDenied: "/access-denied",
    notFound: "/not-found",
    maintenance: "/maintenance",
    otp: "/otp",
    forgotPassword: "/forgot-password",
    profileSettings: "/app/profile-settings",
    notificationPreference: "/app/profile-settings/notification",
    personalInformation: "/app/profile-settings/profile",
    newsletter: "/newsletter",
};

// Helper to add locale to all static routes
function addLocaleToRoutes(routes: Record<string, any>): Record<string, any> {
    const result: Record<string, any> = {};

    for (const [key, value] of Object.entries(routes)) {
        if (typeof value === 'string') {
            // Skip API routes
            if (value.startsWith('/api')) {
                result[key] = value;
            } else {
                result[key] = (locale?: string) => withLocale(value, locale);
            }
        } else if (typeof value === 'object' && value !== null) {
            result[key] = addLocaleToRoutes(value);
        } else {
            result[key] = value;
        }
    }

    return result;
}

// Export the routes with locale support
export const localizedRoutes = addLocaleToRoutes(routes);

export const selfRoutes = [
    {
        path: (locale?: string) => withLocale("/app/self", locale),
        permissions: [],
    },
    {
        path: (locale?: string) => withLocale("/app/projects", locale),
        permissions: [],
    },
    {
        path: (locale?: string) => withLocale("/app/project/create", locale),
        permissions: [],
    },
];

export const protectedRoutes = [
    {
        path: (locale?: string) => withLocale("/app", locale),
        permissions: [],
    },
    {
        path: (locale?: string) => withLocale("/app/executive", locale),
        permissions: [],
    },
    {
        path: (locale?: string) => withLocale("/app/financial", locale),
        permissions: [],
    },
    {
        path: (locale?: string) => withLocale("/app/analytics", locale),
        permissions: [],
    },
    {
        path: (locale?: string) => withLocale("/app/logistics/:path*", locale),
        permissions: [],
    },
    {
        path: (locale?: string) => withLocale("/app/tasks/:path*", locale),
        permissions: [],
    },
    {
        path: (locale?: string) => withLocale("/app/financial/:path*", locale),
        permissions: [],
    },
    {
        path: (locale?: string) => withLocale("/app/planning", locale),
        permissions: [],
    },
    {
        path: (locale?: string) => withLocale("/app/members/profiles/list", locale),
        permissions: ["ROLE_PROFILE_LIST"],
    },
    {
        path: (locale?: string) => withLocale("/app/members/profiles/create", locale),
        permissions: ["ROLE_PROFILE_CREATE"],
    },
    {
        path: (locale?: string) => withLocale("/app/members/profiles/:id", locale),
        permissions: ["ROLE_PROFILE_DETAILS"],
    },
    {
        path: (locale?: string) => withLocale("/app/members/profiles/:id/edit", locale),
        permissions: ["ROLE_PROFILE_EDIT"],
    },
    {
        path: (locale?: string) => withLocale("/app/members/profiles/permissions", locale),
        permissions: ["ROLE_PROFILE_PERMISSIONS"],
    },
];
