import { Profile } from './profile';
import {Department, Organization, User} from "@/types/index.ts";

export enum ContractTypeEnum {
    CDI = 'CDI',
    CDD = 'CDD',
    STAGE = 'STAGE',
    FREELANCE = 'FREELANCE',
    INTERIM = 'INTERIM'
}

export enum MemberInvitationStatus {
    PENDING = 'invited',
    ACCEPTED = 'accepted',
    DECLINED = 'declined',
    EXPIRED = 'expired',
    CANCELLED = 'cancelled',
}

export enum MemberStatus {
    ACTIVE = 'A',
    INACTIVE = 'I',
    SUSPENDED = 'S',
}

export interface Member {
    id?: string;
    firstname: string;
    lastname: string;
    surname?: string;
    phone?: string;
    email: string;
    workPhone?: string;
    workEmail?: string;
    jobTitle?: string;
    status: MemberStatus;
    employeeId?: string;
    office?: string;
    biography?: string;
    note?: string;
    photo?: string;
    profile?: Profile;
    department?: Department;
    startDate: Date;
    endDate?: Date;
    isActive: boolean;
    skills?: string[];
    certifications?: string[];
    tags?: string[];
    createdAt?: string;
    updatedAt?: string;
    user?: User;
    permissions?: string[];
}

export interface MemberInvitation {
    id: string;
    email: string;
    organization?: Organization;
    profile?: Profile;
    status: MemberInvitationStatus;
    createdAt: string;
    expiresAt: string;
    invitedBy: Member;
    message?: string;
    respondedAt?: string;
}
