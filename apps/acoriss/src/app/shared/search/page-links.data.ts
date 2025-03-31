import {routes} from "@/config/routes";

export const pageLinks = [
    {
        name: "Menu",
    },
    {
        name: "Tableau de bord",
        href: routes.project.dashboard,
    },
    {
        name: "Équipes",
        dropdownItems: [
            {
                name: "Membres",
                href: routes.members.list,
            },
            {
                name: "Chats",
                href: routes.members.chat,
            },
            {
                name: "Rôles et permissions",
                href: routes.members.profiles.permissions,
            },
        ],
    },
    {
        name: "Tâches",
        dropdownItems: [
            {
                name: "Liste",
                href: routes.tasks.list,
            },
            {
                name: "Tableau",
                href: routes.tasks.board,
            },
            {
                name: "Chronologie",
                href: routes.tasks.timeline,
            },
        ],
    },
    {
        name: "Planning",
        href: routes.planning.dashboard,
    },
    {
        name: "Dévis",
        href: routes.devis.dashboard,
    },
    {
        name: "Finance",
        dropdownItems: [
            {
                name: "Coûts",
                href: routes.financial.costs,
            },
            {
                name: "Rapport financier",
                href: routes.financial.report,
            },
            {
                name: "Factures",
                href: routes.financial.invoices.list,
            },
        ],
    },
    {
        name: "Matériaux",
        dropdownItems: [
            {
                name: "Stock",
                href: routes.materials.list,
            },
            {
                name: "Liste des matériaux",
                href: routes.materials.list,
            },
            {
                name: "Approvisionnement",
                href: routes.materials.supply,
            },
        ],
    },
    {
        name: "Équipements",
        dropdownItems: [
            {
                name: "Liste des équipements",
                href: routes.equipment.list,
            },
            {
                name: "Maintenance",
                href: routes.equipment.maintenance,
            },
        ],
    },
    {
        name: "Analyse de données",
        href: routes.analytics,
    },
];
