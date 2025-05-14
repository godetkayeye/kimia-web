// Ajouter l'entrée pour les actions départementales dans le menu
{
  name: 'Gestion des départements',
  href: '#',
  icon: <PiBuildings className="h-[18px] w-[18px]" />,
  dropdownItems: [
    {
      name: 'Départements',
      href: '/departments',
      icon: <PiBuildings className="h-4 w-4" />,
    },
    {
      name: 'Actions départementales',
      href: '/department-actions',
      icon: <PiGear className="h-4 w-4" />,
    },
    {
      name: 'Workflows',
      href: '/department-workflows',
      icon: <PiFlowArrow className="h-4 w-4" />,
    },
  ],
},