export enum LAYOUT_OPTIONS {
  HYDROGEN = 'hydrogen',
  HELIUM = 'helium',
  LITHIUM = 'lithium',
  BERYLLIUM = 'beryllium',
  BORON = 'boron',
  CARBON = 'carbon',
}

// Locale Configuration
export enum Locale {
  FRENCH = 'fr',
  ENGLISH = 'en',
  LINGALA = 'li',
}

export enum BoxType {
  MOBILE = 'MOBILE',
  BANK = 'BANK',
  CASHIER = 'CASHIER',
}

export enum BoxOperationType {
  DEPOSIT = 'DEPOSIT',    // Dépôt
  WITHDRAWAL = 'WITHDRAWAL', // Retrait
  TRANSFER = 'TRANSFER',   // Transfert
  EXCHANGE = 'EXCHANGE', // Echange
  PAYMENT = 'PAYMENT'  // Paiment
}

export enum PaymentGateway {
  STRIPE = 'STRIPE',
  COD = 'CASH_ON_DELIVERY',
  CASH = 'CASH',
  PAYIN = 'PAYIN',
  RDCARD = 'RDCARD',
  SCAN_QR = 'SCAN_QR',
  PAYPAL = 'PAYPAL',
}

export enum CouponType {
  FIXED = 'fixed',
  PERCENTAGE = 'percentage',
  FREE_SHIPPING = 'free_shipping',
}

export enum CostType {
  LABOR = 'labor',
  MATERIAL = 'material',
  EQUIPMENT = 'equipment',
  SUBCONTRACTOR = 'subcontractor',
  PERMIT = 'permit',
  INSURANCE = 'insurance',
  CONTINGENCY = 'contingency',
  OVERHEAD = 'overhead',
  TRANSPORT = 'transport',
  MISCELLANEOUS = 'miscellaneous',
  TASK = 'task',
}


/**
 * Rôles système disponibles
 * Utilisé pour la gestion des permissions et l'accès aux fonctionnalités
 */
export enum Role {
  ROLE_SUPER_ADMIN = 'ROLE_SUPER_ADMIN',     // Accès total au système
  ROLE_ADMIN = 'ROLE_ADMIN',                 // Administration générale
  ROLE_MERCHANT = 'ROLE_MERCHANT',           // Gestion commerciale
  ROLE_USER = 'ROLE_USER',                   // Utilisateur standard
  ROLE_TRASH_MANAGEMENT = 'ROLE_TRASH_MANAGEMENT', // Gestion de la corbeille
}


/**
 * Types de vérification OTP (One Time Password)
 * Utilisé pour différentes actions nécessitant une validation
 */
export enum OTPType {
  REGISTRATION = 'REGISTRATION',         // Création de compte
  LOGIN = 'LOGIN',                      // Connexion sécurisée
  PASSWORD_RESET = 'PASSWORD_RESET',     // Réinitialisation mot de passe
  TRANSACTION = 'TRANSACTION',           // Validation de transaction
  PROFILE_UPDATE = 'PROFILE_UPDATE',     // Modification du profil
  EMAIL_CHANGE = 'EMAIL_CHANGE',         // Changement d'email
  PHONE_CHANGE = 'PHONE_CHANGE',         // Changement de téléphone
  WITHDRAWAL = 'WITHDRAWAL',             // Retrait d'argent
  TWO_FACTOR = 'TWO_FACTOR'             // Authentification à deux facteurs
}

export enum UserStatus {
  ACTIVE = 'A',
  BANNED = 'B',
  DELETED = 'D'
}

/**
 * Actions utilisateur possibles
 */
export enum UserAction {
  CHANGE_PASSWORD = 'CHANGE_PASSWORD',
  MANAGE_MERCHANTS = 'MANAGE_MERCHANTS',
  ADMIN_ACTIONS = 'ADMIN_ACTIONS'
}

