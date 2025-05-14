export const DUMMY_ID = 'FC6723757651DB74';

export const tokenCookiesKey = 'tokenKey'

export const ROW_PER_PAGE_OPTIONS = [
  {
    value: 5,
    name: '5',
  },
  {
    value: 10,
    name: '10',
  },
  {
    value: 15,
    name: '15',
  },
  {
    value: 20,
    name: '20',
  },
];

export const ROLES = {
  Administrator: 'Administrator',
  Manager: 'Manager',
  Sales: 'Sales',
  Support: 'Support',
  Developer: 'Developer',
  HRD: 'HR Department',
  RestrictedUser: 'Restricted User',
  Customer: 'Customer',
} as const;

export const PERSIST_STORE_NAME = 'admin'


export const activityTypes = {
  "C": "Création",
  "U": "Mise à jour",
  "RC": "Reçu",
  "D": "Suppression",
  "A": "Approbation",
  "O": "Orientation",
  "V": "Validation",
  "R": "Rejet",
  "AS": "Assignation",
  "CM": "Commentaire",
  "UP": "Upload",
};
