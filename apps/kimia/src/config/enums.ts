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
  TRANSFERT = 'TRANSFERT',   // Transfert
  ADJUSTMENT = 'ADJUSTMENT'  // Ajustement
}

export enum PaymentGateway {
  STRIPE = 'STRIPE',
  COD = 'CASH_ON_DELIVERY',
  CASH = 'CASH',
  FULL_WALLET_PAYMENT = 'FULL_WALLET_PAYMENT',
  PAYPAL = 'PAYPAL',
  MOLLIE = 'MOLLIE',
  RAZORPAY = 'RAZORPAY',
  SSLCOMMERZ = 'SSLCOMMERZ',
  PAYSTACK = 'PAYSTACK',
  PAYMONGO = 'PAYMONGO',
  XENDIT = 'XENDIT',
  IYZICO = 'IYZICO',
  BKASH = 'BKASH',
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

// Role Configuration
export enum Role {
  ADMINISTRATOR = 'Administrator',
  MANAGER = 'Manager',
  SALES = 'Sales',
  SUPPORT = 'Support',
  DEVELOPER = 'Developer',
  HR_DEPARTMENT = 'HR Department',
  RESTRICTED_USER = 'Restricted User',
  CUSTOMER = 'Customer',
}
