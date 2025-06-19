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

export enum PaymentGateway {
    STRIPE = 'stripe',
    COD = 'cash_on_delivery',
    COM = 'cash_on_mobile',
    CASH = 'CASH',
    PAYIN = 'payin',
    RDCARD = 'rdcard',
    SCAN_QR = 'SCAN_QR',
    PAYPAL = 'PAYPAL',
}

export enum PaymentStatus {
    PENDING = 'pending',
    COMPLETED = 'completed',
    FAILED = 'failed',
    REFUNDED = 'refunded',
    CANCELLED = 'cancelled',
}

export enum PaymentMethod {
    CASH = 'CASH',
    CASH_ON_DELIVERY = 'COD',
    CASH_ON_MOBILE = 'COM',
    PAYIN = 'PAYIN',
    RDCARD = 'RDCARD',
    QR_CODE = 'QRC',
    NFC = 'NFC',
    BANK = 'BNK',
    PAYPAL = 'PAYPAL',
    CARD = 'CARD',
    CREDIT_CARD = 'CC',
    MOBILE = 'MOB',
}

export enum CouponType {
    FIXED = 'fixed',
    PERCENTAGE = 'percentage',
    FREE_SHIPPING = 'free_shipping',
    FIXED_AMOUNT = 'fixed_amount',
}

export enum CostType {
    FIXED = 'fixed',
    PERCENTAGE = 'percentage'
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
    // Rôles principaux
    ROLE_SUPER_ADMIN = 'ROLE_SUPER_ADMIN',     // Accès total au système
    ROLE_ADMIN = 'ROLE_ADMIN',                 // Administration générale
    ROLE_MANAGER = 'ROLE_MANAGER',             // Gestion opérationnelle
    ROLE_MERCHANT = 'ROLE_MERCHANT',           // Gestion commerciale
    ROLE_SALES = 'ROLE_SALES',                 // Commercial
    ROLE_SUPPORT = 'ROLE_SUPPORT',             // Support technique
    ROLE_DEVELOPER = 'ROLE_DEVELOPER',         // Développeur
    ROLE_HRD = 'ROLE_HRD',                     // Ressources Humaines
    ROLE_RESTRICTED_USER = 'ROLE_RESTRICTED_USER', // Utilisateur restreint
    ROLE_CUSTOMER = 'ROLE_CUSTOMER',           // Client
    ROLE_USER = 'ROLE_USER',                   // Utilisateur standard
    ROLE_TRASH_MANAGEMENT = 'ROLE_TRASH_MANAGEMENT', // Gestion de la corbeille

    // Gestion des utilisateurs
    ROLE_USER_MANAGEMENT = 'ROLE_USER_MANAGEMENT',
    ROLE_USER_CREATE = 'ROLE_USER_CREATE',
    ROLE_USER_READ = 'ROLE_USER_READ',
    ROLE_USER_UPDATE = 'ROLE_USER_UPDATE',
    ROLE_USER_DELETE = 'ROLE_USER_DELETE',
    ROLE_USER_IMPORT = 'ROLE_USER_IMPORT',
    ROLE_USER_EXPORT = 'ROLE_USER_EXPORT',
    ROLE_USER_LIST = 'ROLE_USER_LIST',
    ROLE_USER_DETAILS = 'ROLE_USER_DETAILS',
    ROLE_USER_CHANGE_PWD = 'ROLE_USER_CHANGE_PWD',

    // Gestion des membres
    ROLE_MEMBER_MANAGEMENT = 'ROLE_MEMBER_MANAGEMENT',
    ROLE_MEMBER_READ = 'ROLE_MEMBER_READ',
    ROLE_MEMBER_UPDATE = 'ROLE_MEMBER_UPDATE',
    ROLE_MEMBER_INVITE = 'ROLE_MEMBER_INVITE',
    ROLE_MEMBER_LIST = 'ROLE_MEMBER_LIST',
    ROLE_MEMBER_CREATE = 'ROLE_MEMBER_CREATE',
    ROLE_MEMBER_ACTIVATE = 'ROLE_MEMBER_ACTIVATE',
    ROLE_MEMBER_DEACTIVATE = 'ROLE_MEMBER_DEACTIVATE',

    // Gestion des caisses
    ROLE_BOX_MANAGEMENT = 'ROLE_BOX_MANAGEMENT',
    ROLE_BOX_LIST = 'ROLE_BOX_LIST',
    ROLE_BOX_DETAILS = 'ROLE_BOX_DETAILS',
    ROLE_BOX_OPERATION_LIST = 'ROLE_BOX_OPERATION_LIST',
    ROLE_BOX_OPERATION_CREATE = 'ROLE_BOX_OPERATION_CREATE',
    ROLE_BOX_BALANCE_VIEW = 'ROLE_BOX_BALANCE_VIEW',

    // Gestion des cartes
    ROLE_CARD_MANAGEMENT = 'ROLE_CARD_MANAGEMENT',
    ROLE_CARD_LIST = 'ROLE_CARD_LIST',
    ROLE_CARD_READ = 'ROLE_CARD_READ',
    ROLE_CARD_CREATE = 'ROLE_CARD_CREATE',
    ROLE_CARD_UPDATE = 'ROLE_CARD_UPDATE',
    ROLE_CARD_GENERATE = 'ROLE_CARD_GENERATE',
    ROLE_CARD_ACTIVATE = 'ROLE_CARD_ACTIVATE',
    ROLE_CARD_DEACTIVATE = 'ROLE_CARD_DEACTIVATE',
    ROLE_CARD_ASSIGN = 'ROLE_CARD_ASSIGN',
    ROLE_CARD_HISTORY = 'ROLE_CARD_HISTORY',

    // Gestion des designs de cartes
    ROLE_CARD_DESIGN_MANAGEMENT = 'ROLE_CARD_DESIGN_MANAGEMENT',
    ROLE_CARD_DESIGN_LIST = 'ROLE_CARD_DESIGN_LIST',
    ROLE_CARD_DESIGN_READ = 'ROLE_CARD_DESIGN_READ',
    ROLE_CARD_DESIGN_CREATE = 'ROLE_CARD_DESIGN_CREATE',
    ROLE_CARD_DESIGN_PREVIEW = 'ROLE_CARD_DESIGN_PREVIEW',

    // Gestion des articles
    ROLE_ARTICLE_MANAGEMENT = 'ROLE_ARTICLE_MANAGEMENT',
    ROLE_ARTICLE_LIST = 'ROLE_ARTICLE_LIST',
    ROLE_ARTICLE_READ = 'ROLE_ARTICLE_READ',
    ROLE_ARTICLE_CREATE = 'ROLE_ARTICLE_CREATE',
    ROLE_ARTICLE_UPDATE = 'ROLE_ARTICLE_UPDATE',
    ROLE_ARTICLE_DELETE = 'ROLE_ARTICLE_DELETE',
    ROLE_ARTICLE_DETAILS = 'ROLE_ARTICLE_DETAILS',

    // Gestion des commandes
    ROLE_ORDER_MANAGEMENT = 'ROLE_ORDER_MANAGEMENT',
    ROLE_ORDER_LIST = 'ROLE_ORDER_LIST',
    ROLE_ORDER_READ = 'ROLE_ORDER_READ',
    ROLE_ORDER_CREATE = 'ROLE_ORDER_CREATE',
    ROLE_ORDER_UPDATE = 'ROLE_ORDER_UPDATE',
    ROLE_ORDER_PROCESS = 'ROLE_ORDER_PROCESS',

    // Gestion des clients
    ROLE_CLIENT_MANAGEMENT = 'ROLE_CLIENT_MANAGEMENT',
    ROLE_CLIENT_LIST = 'ROLE_CLIENT_LIST',
    ROLE_CLIENT_READ = 'ROLE_CLIENT_READ',
    ROLE_CLIENT_CREATE = 'ROLE_CLIENT_CREATE',
    ROLE_CLIENT_UPDATE = 'ROLE_CLIENT_UPDATE',

    // Gestion des adresses
    ROLE_ADDRESS_MANAGEMENT = 'ROLE_ADDRESS_MANAGEMENT',
    ROLE_ADDRESS_LIST = 'ROLE_ADDRESS_LIST',
    ROLE_ADDRESS_READ = 'ROLE_ADDRESS_READ',
    ROLE_ADDRESS_CREATE = 'ROLE_ADDRESS_CREATE',
    ROLE_ADDRESS_UPDATE = 'ROLE_ADDRESS_UPDATE',
    ROLE_ADDRESS_DEFAULT_SET = 'ROLE_ADDRESS_DEFAULT_SET',

    // Gestion des devises
    ROLE_CURRENCY_MANAGEMENT = 'ROLE_CURRENCY_MANAGEMENT',
    ROLE_CURRENCY_LIST = 'ROLE_CURRENCY_LIST',
    ROLE_CURRENCY_READ = 'ROLE_CURRENCY_READ',
    ROLE_CURRENCY_CREATE = 'ROLE_CURRENCY_CREATE',
    ROLE_CURRENCY_UPDATE = 'ROLE_CURRENCY_UPDATE',

    // Gestion de la corbeille
    ROLE_TRASH_VIEW = 'ROLE_TRASH_VIEW',
    ROLE_TRASH_RESTORE = 'ROLE_TRASH_RESTORE',
    ROLE_TRASH_PURGE = 'ROLE_TRASH_PURGE',
    ROLE_TRASH_EMPTY = 'ROLE_TRASH_EMPTY',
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

export enum BarcodeTypeEnum {
    EAN13 = 'ean13',
    EAN8 = 'ean8',
    UPC = 'upc',
    CODE128 = 'code128',
    QR = 'qr',
    DATAMATRIX = 'datamatrix',
}

// Ajout de l'enum pour les types de contacts dans le chat
export enum ContactType {
    BOT = 'bot',
    MEMBER = 'member',
    TEAM = 'team',
    DEPARTMENT = 'department',
    CHANNEL = 'channel',
}

