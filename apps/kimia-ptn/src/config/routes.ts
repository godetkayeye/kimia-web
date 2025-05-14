export const appPath = '/app';
export const routes = {
    dashboard: `${appPath}`,
    document: {
        list: `${appPath}/document/list`,
        archive: `${appPath}/document/archive`,
        create: `${appPath}/document/create`,
        view: (id: number) => `${appPath}/document/${id}`,
        edit: (id: number) => `${appPath}/document/${id}/edit`,
        activity: (id: number) => `${appPath}/document/${id}/activity`,
        assignation: (id: number) => `${appPath}/document/${id}/assignation`,
        comment: (id: number) => `${appPath}/document/${id}/comment`,
    },
    report: {
        list: `${appPath}/report/list`,
        view: (id: number) => `${appPath}/report/${id}`,
    },
    office: {
        list: `${appPath}/office/list`,
        create: `${appPath}/office/create`,
        view: (id: number) => `${appPath}/office/${id}`,
        edit: (id: number) => `${appPath}/office/${id}/edit`,
        documents: (id: number) => `${appPath}/office/${id}/documents`,
        actions: (id: number) => `${appPath}/office/${id}/actions`,
    },
    goal: {
        list: `${appPath}/goal/list`,
        overview: `${appPath}/goal/overview`,
        create: `${appPath}/goal/create`,
        view: (id: number) => `${appPath}/goal/${id}`,
        edit: (id: number) => `${appPath}/goal/${id}/edit`,
    },
    user: {
        list: `${appPath}/user/list`,
        create: `${appPath}/user/create`,
        view: (id: string) => `${appPath}/user/${id}`,
        edit: (id: string) => `${appPath}/user/${id}/edit`,
        profile: {
            list: `${appPath}/user/profile/list`,
            create: `${appPath}/user/profile/create`,
            view: (id: number) => `${appPath}/user/profile/${id}`,
            edit: (id: number) => `${appPath}/user/profile/${id}/edit`,
        },
        attendance: {
            list: `${appPath}/user/attendance/list`,
            create: `${appPath}/user/attendance/create`,
            view: (id: number) => `${appPath}/user/attendance/${id}`,
            edit: (id: number) => `${appPath}/user/attendance/${id}/edit`,
        }
    },
    planning: {
        calendar: {
            meeting: `${appPath}/planning/meeting`,
            mission: `${appPath}/planning/mission`,
            appointment: `${appPath}/planning/appointment`,
            event: `${appPath}/planning/event`,
        },
        create: `${appPath}/planning/create`,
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