import { Profile } from './profile';
import { User } from "@core/types";
import { Organization } from "@core/types/organization";
import { Member } from "@core/types/member";
import { Event } from "@core/types/event";
import { Meet } from "@core/types/meet";
import { Project } from "@core/types/project";
import { Team } from "@core/types/team";

export enum InvitationStatus {
    PENDING = 'invited',
    ACCEPTED = 'accepted',
    DECLINED = 'declined',
    EXPIRED = 'expired',
    CANCELLED = 'cancelled',
}

export enum InvitationType {
    MEMBER = 'member',
    EVENT = 'event',
    MEET = 'meet',
    PROJECT = 'project',
    TEAM = 'team',
}

export interface Invitation {
    id: string;
    email: string;
    organization?: Organization;
    status: InvitationStatus;
    type: InvitationType;
    createdAt: string;
    expiresAt: string;
    invitedBy: Member;
    message?: string;
    respondedAt?: string;
    user?: User;
    
    // Entités associées selon le type
    profile?: Profile;
    event?: Event;
    meet?: Meet;
    project?: Project;
    team?: Team;
}