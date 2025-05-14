import {
    PiArchive,
    PiBriefcase,
    PiBriefcaseDuotone,
    PiCalendarDots,
    PiCurrencyCircleDollarDuotone,
    PiFolderPlus,
    PiUserListDuotone,
    PiUsersDuotone
} from 'react-icons/pi';
import {routes} from "@/config/routes.ts";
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
        href: routes.office.list,
        icon: <PiBriefcaseDuotone/>,
        permissions: [
            "ROLE_OFFICE_DETAILS",
            "ROLE_OFFICE_LIST",
            "ROLE_OFFICE_CREATE",
            "ROLE_OFFICE_UPDATE"
        ],
    },
    {
        name: 'Documents',
        href: routes.document.list,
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
                href: routes.user.list,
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
                href: routes.user.attendance.list,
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
                href: routes.user.profile.list,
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
                href: routes.planning.calendar.mission,
                permissions: [],
                icon: <PiCurrencyCircleDollarDuotone/>,
            },
            {
                name: 'Réunions',
                href: routes.planning.calendar.meeting,
                permissions: [],
                icon: <PiCurrencyCircleDollarDuotone/>,
            },
            {
                name: 'Rendez-vous',
                href: routes.planning.calendar.appointment,
                permissions: [],
                icon: <PiCurrencyCircleDollarDuotone/>,
            },
            {
                name: 'Événements',
                href: routes.planning.calendar.event,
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
                href: routes.goal.overview,
                permissions: [],
                icon: <PiCurrencyCircleDollarDuotone/>,
            },
            {
                name: 'Liste',
                href: routes.goal.list,
                permissions: [],
                icon: <PiCurrencyCircleDollarDuotone/>,
            },
            {
                name: 'Nouvel objectif',
                href: routes.goal.create,
                permissions: [],
                icon: <PiCurrencyCircleDollarDuotone/>,
            },

        ],
    },
    {
        name: 'Rapports',
        href: routes.report.list,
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
        href: routes.document.archive,
        icon: <PiArchive/>,
        permissions: [
            "ROLE_DOCUMENT_ARCHIVE"
        ],
    },
];
