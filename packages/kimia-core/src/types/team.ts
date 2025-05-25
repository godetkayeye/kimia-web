import { Organization } from './organization';
import { Member } from './member';

export interface Team {
    id: string;
    name: string;
    description?: string;
    organization: Organization;
    leader?: Member;
    members: Member[];
    createdAt: string;
    updatedAt: string;
    createdBy?: Member;
    updatedBy?: Member;
}