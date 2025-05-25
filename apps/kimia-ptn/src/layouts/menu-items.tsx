import {
    PiArchive,
    PiBriefcase,
    PiBriefcaseDuotone,
    PiCalendarDots,
    PiCurrencyCircleDollarDuotone,
    PiFolderPlus,
    PiListBullets,
    PiUserListDuotone,
    PiUsersDuotone
} from 'react-icons/pi';
import {routes} from "@/config/routes";
import {TbTargetArrow} from "react-icons/tb";
import {HiDocumentReport} from "react-icons/hi";

export const menuItems = [
    {
        name: 'Menu',
        permissions: []
    },
    {
        name: 'Tableau de bord',
        href: routes.dashboard,
        icon: <PiBriefcase/>,
        permissions: [],
    },
    {
        name: 'Départements',
        href: routes.departments.list,
        icon: <PiBriefcaseDuotone/>,
        permissions: [
            "ROLE_DEPARMENT_DETAILS",
            "ROLE_DEPARMENT_LIST",
            "ROLE_DEPARMENT_CREATE",
            "ROLE_DEPARMENT_UPDATE"
        ],
    },
    {
        name: 'Documents',
        href: routes.documents.list,
        icon: <PiFolderPlus/>,
        permissions: [
            "ROLE_DOCUMENT_LIST",
            "ROLE_DOCUMENT_DETAILS",
            "ROLE_DOCUMENT_CREATE",
            "ROLE_DOCUMENT_UPLOAD",
            "ROLE_DOCUMENT_RECEIVE",
            "ROLE_DOCUMENT_VALIDATE",
            "ROLE_DOCUMENT_ORIENTATE",
            "ROLE_DOCUMENT_UPDATE"
        ],
    },
    {
        name: 'Types de documents',
        href: routes.documents.types,
        icon: <PiListBullets/>,
        permissions: [
            "ROLE_DOCUMENT_TYPE_LIST",
            "ROLE_DOCUMENT_TYPE_CREATE",
            "ROLE_DOCUMENT_TYPE_EDIT",
            "ROLE_DOCUMENT_TYPE_DELETE"
        ],
    },
    {
        name: 'Ressources humaines',
        href: '#',
        icon: <PiUsersDuotone/>,
        permissions: [
            "ROLE_USER_DETAILS",
            "ROLE_USER_LIST",
            "ROLE_USER_CREATE",
            "ROLE_USER_EDIT",
            "ROLE_USER_LOCK",
            "ROLE_PROFILE_DETAILS",
            "ROLE_PROFILE_LIST",
            "ROLE_PROFILE_CREATE",
            "ROLE_PROFILE_UPDATE"
        ],
        dropdownItems: [
            {
                name: 'Liste de membres',
                href: routes.members.list,
                permissions: [
                    "ROLE_USER_DETAILS",
                    "ROLE_USER_LIST",
                    "ROLE_USER_CREATE",
                    "ROLE_USER_EDIT",
                    "ROLE_USER_LOCK"
                ],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'Présence',
                href: routes.members.attendances.list,
                permissions: [
                    /*"ROLE_ATTENDANCE_DETAILS",
                    "ROLE_ATTENDANCE_LIST",
                    "ROLE_ATTENDANCE_CREATE",
                    "ROLE_ATTENDANCE_UPDATE"*/
                ],
                icon: <PiUserListDuotone/>,
            },
            {
                name: 'Profiles',
                href: routes.members.profiles.list,
                permissions: [
                    "ROLE_PROFILE_DETAILS",
                    "ROLE_PROFILE_LIST",
                    "ROLE_PROFILE_CREATE",
                    "ROLE_PROFILE_UPDATE"
                ],
                icon: <PiUserListDuotone/>,
            },
        ],
    },
    {
        name: 'Calendrier',
        href: '#',
        icon: <PiCalendarDots/>,
        permissions: [
            "ROLE_PLANNING_LIST",
            "ROLE_PLANNING_DETAILS",
            "ROLE_PLANNING_CREATE",
            "ROLE_PLANNING_UPDATE"
        ],
        dropdownItems: [
            {
                name: 'Missions',
                href: routes.plannings.calendar.missions,
                permissions: [],
                icon: <PiCurrencyCircleDollarDuotone/>,
            },
            {
                name: 'Réunions',
                href: routes.plannings.calendar.meetings,
                permissions: [],
                icon: <PiCurrencyCircleDollarDuotone/>,
            },
            {
                name: 'Rendez-vous',
                href: routes.plannings.calendar.appointments,
                permissions: [],
                icon: <PiCurrencyCircleDollarDuotone/>,
            },
            {
                name: 'Événements',
                href: routes.plannings.calendar.events,
                permissions: [],
                icon: <PiCurrencyCircleDollarDuotone/>,
            },
        ],
    },
    {
        name: 'Objectifs',
        href: '#',
        icon: <TbTargetArrow />,
        permissions: [
            "ROLE_GOAL_LIST",
            "ROLE_GOAL_DETAILS",
            "ROLE_GOAL_CREATE",
            "ROLE_GOAL_UPDATE"
        ],
        dropdownItems: [
            {
                name: 'Résumé',
                href: routes.goals.overview,
                permissions: [],
                icon: <PiCurrencyCircleDollarDuotone/>,
            },
            {
                name: 'Liste',
                href: routes.goals.list,
                permissions: [],
                icon: <PiCurrencyCircleDollarDuotone/>,
            },
            {
                name: 'Nouvel objectif',
                href: routes.goals.create,
                permissions: [],
                icon: <PiCurrencyCircleDollarDuotone/>,
            },

        ],
    },
    {
        name: 'Rapports',
        href: routes.reports.list,
        icon: <HiDocumentReport/>,
        permissions: [
            "ROLE_REPORT_CREATE",
            "ROLE_REPORT_UPDATE",
            "ROLE_REPORT_LIST",
            "ROLE_REPORT_DETAILS",
        ],
    },
    {
        name: 'Archives',
        href: routes.documents.archive,
        icon: <PiArchive/>,
        permissions: [
            "ROLE_DOCUMENT_ARCHIVE"
        ],
    },
];
