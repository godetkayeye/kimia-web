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

export interface Department {
    id: string;
    name: string;
    description?: string;
    parent?: Department;
    departmentType?: DepartmentType;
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
}

export interface CreateDepartmentDto {
    name: string;
    description?: string;
    parent?: string; // ID du département parent
    departmentType?: string; // ID du type de département
    isActive?: boolean;
    defaultStockAlertThreshold?: number;
}

export interface UpdateDepartmentDto {
    id: string;
    name?: string;
    description?: string;
    parent?: string;
    departmentType?: string;
    isActive?: boolean;
    defaultStockAlertThreshold?: number;
}

export interface CreateDepartmentTypeDto {
    name: string;
    code: DepartmentTypeCode;
    description?: string;
    isActive?: boolean;
}

export interface UpdateDepartmentTypeDto {
    id: string;
    name?: string;
    code?: DepartmentTypeCode;
    description?: string;
    isActive?: boolean;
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
