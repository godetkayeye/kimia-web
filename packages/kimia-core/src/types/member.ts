import { Profile } from './profile';
import {Attachment, User} from "@core/types";
import {Organization} from "@core/types/organization";
import {Department} from "@core/types/department";
import { InvitationStatus } from '@core/types/invitation.ts'

export enum ContractTypeEnum {
  CDI = 'cdi',
  CDD = 'cdd',
  STAGE = 'stage',
  FREELANCE = 'freelance',
  INTERIM = 'interim',
  APPRENTICESHIP = 'apprenticeship',
  CONTRUCTOR = 'contractor'
}

export enum WorkScheduleEnum {
  FULL_TIME = 'full-time',
  PART_TIME = 'part-time',
  FLEXIBLE = 'flexible',
  REMOTE = 'remote'
}

export enum PaymentFrequencyEnum {
  MONTHLY = 'monthly',
  BIWEEKLY = 'biweekly',
  WEEKLY = 'weekly',
  QUARTERLY = 'quarterly',
  ANNUALLY = 'annually'
}

export enum MemberStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    SUSPENDED = 'suspended',
    PENDING = 'pending',
    TERMINATED = 'terminated'
}

export interface CreateMemberDto {
  createAccount?: boolean;
  profile?: string; // ID du profil
  email: string;
  firstname: string;
  lastname: string;
  postname?: string;
  plainPassword?: string;
  phone?: string;
  country?: string;
  department?: string; // ID du département
  organization?: string; // ID de l'organisation
  locale?: string;
  status?: MemberStatus;
  photo?: File;
  workEmail?: string;
  workPhone?: string;

  // Informations contractuelles
  contractType?: ContractTypeEnum;
  startDate?: Date; // Format ISO
  endDate?: Date; // Format ISO
  salary?: number;
  currency?: string;
  jobTitle?: string;
  workSchedule?: WorkScheduleEnum;
  workDays?: string[]; // Jours de la semaine
  workStartTime?: string; // Format HH:MM
  workEndTime?: string; // Format HH:MM
  hoursPerWeek?: number;
  remoteLocation?: string;

  // Informations de paiement
  paymentFrequency?: PaymentFrequencyEnum;
  paymentDay?: string;
  paymentWeekday?: string;

  // Informations additionnelles
  note?: string;
  biography?: string;
}

export interface Member {
  id: string;
  email: string;
  firstname: string;
  lastname: string;
  postname?: string;
  fullName?: string;
  phone?: string;
  country?: string;
  department?: Department;
  organization?: Organization;
  profile?: Profile;
  locale?: string;
  status?: MemberStatus;

  // Informations contractuelles
  contractType?: ContractTypeEnum;
  startDate?: string;
  endDate?: string;
  salary?: number;
  currency?: string;
  jobTitle?: string;
  workSchedule?: WorkScheduleEnum;
  workDays?: string[];
  workStartTime?: string;
  workEndTime?: string;
  hoursPerWeek?: number;
  remoteLocation?: string;

  // Informations de paiement
  paymentFrequency?: PaymentFrequencyEnum;
  paymentDay?: string;
  paymentWeekday?: string;

  // Informations additionnelles
  note?: string;
  biography?: string;

  createdAt?: string;
  updatedAt?: string;
  user?: User;
  permissions?: string[];
  photo?: Attachment;
  skills?: string[];
  certifications?: string[];
  tags?: string[];
  isActive: boolean;
}

export interface MemberInvitation {
    id: string;
    email: string;
    organization?: Organization;
    profile?: Profile;
    status: InvitationStatus;
    createdAt: string;
    expiresAt: string;
    invitedBy: Member;
    message?: string;
    respondedAt?: string;
}
