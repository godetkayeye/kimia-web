import { Currency } from './currency';

export enum SubscriptionStatusEnum {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  TRIAL = 'TRIAL',
  CANCELLED = 'CANCELLED',
  PENDING = 'PENDING',
  EXPIRED = 'EXPIRED',
}

export enum BillingPeriodEnum {
  MONTHLY = 'monthly',
  QUARTERLY = 'QUARTERLY',
  BIANNUAL = 'BIANNUAL',
  ANNUAL = 'ANNUAL',
}


export enum ApplicationPeriodTypeEnum {
  IMMEDIATE = 'IMMEDIATE',
  END_OF_PERIOD = 'END_OF_PERIOD',
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency?: Currency;
  billingPeriod: BillingPeriodEnum;
  features: string[];
  modules: string[];
  limits?: Record<string, any>;
  isActive: boolean;
  isDefault: boolean;
  trialDays?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Subscription {
  id: string;
  plan: SubscriptionPlan;
  price: number;
  currency?: Currency;
  billingPeriod: BillingPeriodEnum;
  features: string[];
  modules: string[];
  limits?: Record<string, any>;
  status: SubscriptionStatusEnum;
  trialDays?: number;
  startDate: string;
  endDate?: string;
  customPrice?: number;
  customFeatures?: string[];
  customModules?: string[];
  customLimits?: Record<string, any>;
  paymentMethod?: PaymentMethodsEnum;
  lastPaymentDate?: string;
  nextPaymentDate?: string;
  autoRenew?: boolean;
  paymentReference?: string;
  paymentTransactionId?: string;
  cancellationReason?: string;
  cancelledAt?: string;
  nextPlan?: SubscriptionPlan;
  nextBillingPeriod?: string;
  nextCustomPrice?: number;
  nextCustomFeatures?: string[];
  nextCustomModules?: string[];
  nextCustomLimits?: Record<string, any>;
  pendingChanges?: Record<string, any>;
  paymentStatus?: PaymentStatusEnum;
  lastPaymentError?: string;
  paymentAttempts?: number;
  amountDue?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface SubscribeDto {
  plan: string;
  currency?: string;
  billingPeriod: BillingPeriodEnum;
  customFeatures?: string[];
  customModules?: string[];
  customLimits?: Record<string, any>;
  paymentMethod?: PaymentMethodsEnum;
  autoRenew?: boolean;
  processPaymentNow?: boolean;
}

export interface ChangeSubscriptionDto {
  newPlan?: string;
  billingPeriod: BillingPeriodEnum;
  applyWhen: ApplicationPeriodTypeEnum;
  customFeatures?: string[];
  customModules?: string[];
  customLimits?: Record<string, any>;
}

export interface CancelSubscriptionDto {
  cancelWhen: ApplicationPeriodTypeEnum;
  reason?: string;
}