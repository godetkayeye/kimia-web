export const types = [
    {label: 'Réunion', value: 'C'},
    {label: 'Rendez-vous', value: 'R'},
    {label: 'Événement', value: 'E'},
    {label: 'Tâche', value: 'T'},
    {label: 'Rapport', value: 'P'},
    {label: 'Mission', value: 'M'}
];

export const typesLabel = types.reduce((acc, {label, value}) => {
    acc[value] = label;
    return acc;
}, {} as Record<string, string>);

export const typesTitle = [
    {label: 'une réunion', value: 'C'},
    {label: 'un rendez-vous', value: 'R'},
    {label: 'un événement', value: 'E'},
    {label: 'une tâche', value: 'T'},
    {label: 'un rapport', value: 'P'},
    {label: 'une mission', value: 'M'}
];

export const typesTitleLabel = typesTitle.reduce((acc, {label, value}) => {
    acc[value] = label;
    return acc;
}, {} as Record<string, string>);