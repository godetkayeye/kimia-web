export const appPath = '/app';
export const routes = {
    dashboard: `${appPath}`,
    documents: {
        list: `${appPath}/documents/list`,
        archive: `${appPath}/documents/archive`,
        create: `${appPath}/documents/create`,
        types: `${appPath}/documents/types/list`,
        view: (id: string) => `${appPath}/documents/${id}`,
        edit: (id: string) => `${appPath}/documents/${id}/edit`,
        activity: (id: string) => `${appPath}/documents/${id}/activity`,
        assignation: (id: string) => `${appPath}/documents/${id}/assignation`,
        comment: (id: string) => `${appPath}/documents/${id}/comment`,
    },
    reports: {
        list: `${appPath}/reports/list`,
        view: (id: string) => `${appPath}/reports/${id}`,
    },
    departments: {
        list: `${appPath}/departments/list`,
        create: `${appPath}/departments/create`,
        view: (id: string) => `${appPath}/departments/${id}`,
        edit: (id: string) => `${appPath}/departments/${id}/edit`,
        documents: (id: string) => `${appPath}/departments/${id}/documents`,
        actions: (id: string) => `${appPath}/departments/${id}/actions`,
    },
    goals: {
        list: `${appPath}/goals/list`,
        overview: `${appPath}/goals/overview`,
        create: `${appPath}/goals/create`,
        view: (id: string) => `${appPath}/goals/${id}`,
        edit: (id: string) => `${appPath}/goals/${id}/edit`,
    },
    members: {
        list: `${appPath}/members/list`,
        create: `${appPath}/members/create`,
        view: (id: string) => `${appPath}/members/${id}`,
        edit: (id: string) => `${appPath}/members/${id}/edit`,
        profiles: {
            list: `${appPath}/members/profiles/list`,
            create: `${appPath}/members/profiles/create`,
            view: (id: number) => `${appPath}/members/profiles/${id}`,
            edit: (id: number) => `${appPath}/members/profiles/${id}/edit`,
        },
        attendances: {
            list: `${appPath}/members/attendances/list`,
            create: `${appPath}/members/attendances/create`,
            view: (id: number) => `${appPath}/members/attendances/${id}`,
            edit: (id: number) => `${appPath}/members/attendances/${id}/edit`,
        }
    },
    plannings: {
        calendar: {
            meetings: `${appPath}/plannings/meetings`,
            missions: `${appPath}/plannings/missions`,
            appointments: `${appPath}/plannings/appointments`,
            events: `${appPath}/plannings/event`,
        },
        create: `${appPath}/plannings/create`,
    },
    profile: "/profile",
    welcome: "/welcome",
    comingSoon: "/coming-soon",
    accessDenied: "/access-denied",
    notFound: "/not-found",
    maintenance: "/maintenance",
    blank: "/blank",
    signIn: "/",
    signUp: "/sign-up",
    otp: "/otp",
    forgotPassword: "/forgot-password",
    profileSettings: "/app/profile-settings",
    notificationPreference: "/app/profile-settings/notification",
    personalInformation: "/app/profile-settings/profile",
    newsletter: "/newsletter",
}

export const protectedRoutes = [
    {
        path: '/app',
        permissions: [],
    }
];