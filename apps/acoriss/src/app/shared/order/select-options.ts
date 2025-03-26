const status = [
  {label: "Complété", value: "C"},
  {label: "En attente", value: "W"},
  {label: "En cours", value: "P"},
];

export const statusLabel = Object.fromEntries(status.map(item => [item.value, item.label]));


export const units = [
  {label: 'Article', value: 'A'},
  {label: 'Pièce', value: 'P'},
  {label: 'Litre', value: 'L'},
  {label: 'Mètre', value: 'M'},
];

export const unitLabel = Object.fromEntries(units.map(unit => [unit.value, unit.label]));

const paymentMethods = [
  {label: 'Espèces', value: "CSH"},
  {label: 'Paiement mobile', value: "MOB"},
  {label: 'Virement bancaire', value: "BNK"},
  {label: 'Paiement à la Livraison', value: "COD"},
  {label: 'Espèces sur mobile', value: "COM"},
  {label: 'Paiement NFC', value: "NFC"},
  {label: 'Paiement par QR Code', value: "QRC"},
];

export const paymentMethodLabel = Object.fromEntries(paymentMethods.map(paymentMethod => [paymentMethod.value, paymentMethod.label]));
