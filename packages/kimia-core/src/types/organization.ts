import {Currency} from "./currency";
import {Address, Attachment} from "./index";
import {Rate} from "./rate";
import { Theme, ThemeColors } from '@core/utils/theme-utils'
import {Locale} from "@core/config/enums.ts";
import {Member} from "@core/types/member.ts";
import { Department } from '@core/types/department.ts'

export enum OrganizationRole {
    OWNER = 'OWNER',
    ADMIN = 'ADMIN',
    MEMBER = 'MEMBER'
}

export enum OrganizationPermission {
    MANAGE_MEMBERS = 'MANAGE_MEMBERS',
    MANAGE_SETTINGS = 'MANAGE_SETTINGS',
    VIEW_FINANCIALS = 'VIEW_FINANCIALS',
    MANAGE_BILLING = 'MANAGE_BILLING',
    MANAGE_PROJECTS = 'MANAGE_PROJECTS'
}

export interface OrganizationDefault {
    name: string
    shortName: string
    description?: string
    country?: string;
    isSuper: boolean;
}

export interface Organization extends OrganizationDefault {
    id: string
    slug?: string
    status: 'active' | 'inactive' | 'suspended';
    type: OrganizationTypeEnum;
    createdAt: Date | string;
    updatedAt: Date | string;
    slogan?: string;
    token?: string;
    email: string;
    phone: string;
    currency: Currency;
    rate: Rate;
    rates: Rate[];
    logo?: Attachment;
    logoSmall?: Attachment;
    logoBlack?: Attachment;
    logoBlackSmall?: Attachment;
    address: Address;
    isPremium: boolean;
    theme?: Theme;
    size?: number;
    website?: string;
    city?: string;
    zipCode?: string;
    country?: string;
    isActive: boolean;
    locale: Locale;
    principalMember?: Member;
    subscription?: Subscription;
    departments?: Department[];
}

export interface ModelOrganization {
    id: number;
    name: string;
    isSupported: boolean;
}

export enum OrganizationTypeEnum {
    COMPANY = 'COMPANY',
    ASSOCIATION = 'ASSOCIATION',
    SCHOOL = 'SCHOOL',
    CHURCH = 'CHURCH',
    GOVERNMENT = 'GOVERNMENT',
    OTHER = 'OTHER',
}

