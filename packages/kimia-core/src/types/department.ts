import { Order } from './order';
import { Organization } from './organization';
import { Member } from './member';
import { Client } from './client';
import { Wallet } from './wallet';
import { Document } from './document';

export enum DepartmentTypeCode {
    STANDARD = 'STANDARD',
    WAREHOUSE = 'WAREHOUSE',
    SALES = 'SALES',
    ADMIN = 'ADMIN',
    ACCOUNTING = 'ACCOUNTING',
    HR = 'HR',
    IT = 'IT',
    LOGISTICS = 'LOGISTICS',
    PRODUCTION = 'PRODUCTION',
    QUALITY = 'QUALITY',
    RD = 'RD',
    MARKETING = 'MARKETING',
    CUSTOMER_SERVICE = 'CUSTOMER_SERVICE',
}

export enum DepartmentStatusEnum {
    PENDING = 'PENDING',
    PROCESSING = 'PROCESSING',
    COMPLETED = 'COMPLETED',
    REJECTED = 'REJECTED',
    CANCELLED = 'CANCELLED'
}

export enum DepartmentActionTypeEnum {
    FORWARD = 'FORWARD',
    UPDATE_STATUS = 'UPDATE_STATUS',
    NOTIFY = 'NOTIFY',
    VALIDATE = 'VALIDATE',
    REJECT = 'REJECT'
}

export enum ShippingFeeMethodEnum {
    FREE = 'FREE',
    FLAT_RATE = 'FLAT_RATE',
    WEIGHT_BASED = 'WEIGHT_BASED',
    DISTANCE_BASED = 'DISTANCE_BASED',
    TIME_BASED = 'TIME_BASED',
}

export interface DepartmentType {
    id: string;
    name: string;
    code: DepartmentTypeCode;
    description?: string;
    isActive: boolean;
    createdAt: string;
    updatedAt?: string;
    createdBy?: Member;
    updatedBy?: Member;
    deletedBy?: Member;
    deletedAt?: string;
    isDeleted?: boolean;
}

// Interface pour les zones de livraison personnalisées
interface DeliveryZone {
    pattern: string;
    fee: number;
}

// Interface pour la configuration de livraison
interface DeliveryConfig {
    flatRate?: number;
    baseRate?: number;
    ratePerKg?: number;
    ratePerKm?: number;
    timeBased?: number;
    freeDeliveryThreshold?: number;
    baseFee?: number;
    feePerKg?: number;
    zones: DeliveryZone[];
}

// Interface pour les actions spécifiques
interface SpecificAction {
    id?: string;
    label: string;
    type: string;
    requirement?: string;
    departmentToSendId?: string | null;
    officeToSendId?: string | null;
    statusToUpdate?: string | null;
    notificationMessage?: string;
}

export interface Department {
    id: string;
    name: string;
    description?: string;
    parent?: Department;
    departmentType?: DepartmentType;
    departmentActions?: DepartmentAction[];
    departments?: Department[]; // sous-départements
    orders?: Order[];
    clients?: Client[];
    members?: Member[];
    wallets?: Wallet[];
    documents?: Document[];
    isActive: boolean;
    isBookable: boolean;
    isBooked: boolean;
    bookedBy?: Client;
    bookedAt?: string;
    createdAt: string;
    updatedAt?: string;
    createdBy?: Member;
    updatedBy?: Member;
    deletedBy?: Member;
    deletedAt?: string;
    isDeleted?: boolean;
    defaultStockAlertThreshold?: number;
    hasCustomDeliveryFees: boolean;
    baseDeliveryFee?: number;
    deliveryFeeMethod?: ShippingFeeMethodEnum;
    deliveryConfig?: DeliveryConfig;
    deliveryZones: string[];
    specificActions: SpecificAction[];
    refSyntax?: string;
    refCounter?: number;
}

export interface CreateDepartmentDto {
    name: string;
    description?: string;
    parent?: string; // ID du département parent
    departmentType?: string; // ID du type de département
    isActive?: boolean;
    defaultStockAlertThreshold?: number;
    hasCustomDeliveryFees?: boolean;
    baseDeliveryFee?: number;
    deliveryFeeMethod?: ShippingFeeMethodEnum;
    deliveryConfig?: DeliveryConfig;
    deliveryZones?: string[];
    specificActions?: SpecificAction[];
}

export interface UpdateDepartmentDto {
    id: string;
    data: Partial<CreateDepartmentDto>;
}

// Interface pour les actions de département
export interface DepartmentAction {
    id: string;
    name: string;
    code: string;
    description?: string;
    isActive: boolean;
    isSystem: boolean;
    requiredRoles?: string[];
    sourceDepartmentType?: DepartmentType;
    targetDepartmentType?: DepartmentType;
    specificDepartments?: Department[];
    createdAt: string;
    updatedAt?: string;
    createdBy?: Member;
    updatedBy?: Member;
    deletedBy?: Member;
    deletedAt?: string;
    isDeleted?: boolean;
}

export interface CreateDepartmentActionDto {
    name: string;
    code: string;
    description?: string;
    isActive?: boolean;
    requiredRoles?: string[];
    sourceDepartmentType?: string;
    targetDepartmentType?: string;
    specificDepartments?: string[];
}

export interface UpdateDepartmentActionDto {
    id: string;
    name?: string;
    code?: string;
    description?: string;
    isActive?: boolean;
    requiredRoles?: string[];
    sourceDepartmentType?: string;
    targetDepartmentType?: string;
    specificDepartments?: string[];
}
