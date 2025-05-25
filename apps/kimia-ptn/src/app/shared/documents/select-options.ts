

export const statusColors = {
    RC: 'info',
    PV: 'warning',
    RG: 'primary',
    PO: 'warning',
    OR: 'secondary',
    IP: 'info',
    AI: 'warning',
    UV: 'info',
    AP: 'success',
    RJ: 'danger',
    IE: 'info',
    FU: 'secondary',
    CO: 'success',
    AR: 'secondary',
    V: 'success',
};

export const statusWithColors = {
    "RC": {label: "Reçu", color: "#3498db"}, // Bleu clair
    "PV": {label: "En attente de vérification", color: "#f1c40f"}, // Jaune
    "RG": {label: "Enregistré", color: "#2ecc71"}, // Vert clair
    "PO": {label: "En attente d'orientation", color: "#e67e22"}, // Orange foncé
    "OR": {label: "Orienté", color: "#9b59b6"}, // Violet
    "IP": {label: "En cours de traitement", color: "#e74c3c"}, // Rouge
    "AI": {label: "En attente d'informations complémentaires", color: "#1abc9c"}, // Turquoise
    "UV": {label: "En cours de validation", color: "#2980b9"}, // Bleu foncé
    "AP": {label: "Approuvé", color: "#27ae60"}, // Vert
    "RJ": {label: "Rejeté", color: "#c0392b"}, // Rouge sombre
    "IE": {label: "En cours d'exécution", color: "#8e44ad"}, // Violet foncé
    "FU": {label: "Suivi en cours", color: "#f39c12"}, // Orange
    "CO": {label: "Traité", color: "#34495e"}, // Gris bleuté
    "AR": {label: "Archivé", color: "#7f8c8d"}, // Gris clair
    "V": {label: "Validé", color: "#16a085"} // Vert turquoise
};


export const prioritiesColors = {
    'low': 'secondary',
    'normal': 'success',
    'high': 'warning',
    'urgent': 'danger',
};

export const priorities = [
    { label: 'Basse priorité', value: 'low' },
    { label: 'Priorité moyenne', value: 'normal' },
    { label: 'Haute priorité', value: 'high' },
    { label: 'Urgente', value: 'urgent' },
];

export const priorityLabel = priorities.reduce((acc, { label, value }) => {
    acc[value] = label;
    return acc;
}, {} as Record<string, string>);

export const priorityWithColors = {
    "low": {label: "Basse priorité", color: "#7f8c8d"}, // Gris
    "normal": {label: "Priorité moyenne", color: "#2ecc71"}, // Vert
    "high": {label: "Haute priorité", color: "#f39c12"}, // Orange
    "urgent": {label: "Urgente", color: "#e74c3c"}, // Rouge
};


export const types = [
    { label: 'Lettre', value: 'LT' },
    { label: 'Rapport', value: 'RP' },
    { label: 'Note', value: 'NT' },
    { label: 'Décret', value: 'DK' },
    { label: 'Avis', value: 'OP' },
    { label: 'Proposition', value: 'PP' },
    { label: 'Circulaire', value: 'CC' },
    { label: 'Comptes Rendus', value: 'MM' },
    { label: 'Contrat', value: 'CT' },
    { label: 'Facture', value: 'IV' },
    { label: 'Acte officiel', value: 'OA' },
    { label: 'Autres', value: 'OT' }
];

export const typesLabel = types.reduce((acc, { label, value }) => {
    acc[value] = label;
    return acc;
}, {} as Record<string, string>);