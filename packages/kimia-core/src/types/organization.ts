import {Currency} from "./currency";
import {Address, Attachment} from "./index";
import {Rate} from "./rate";
import {ThemeColors} from "@core/utils/theme-utils.ts";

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
  slug: string
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
  createdAt: Date
  updatedAt: Date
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
  theme?: ThemeColors;
}

export interface ModelOrganization {
  id: number;
  name: string;
  isSupported: boolean;
}
