import { Organization } from './organization';
import { Member } from './member';

export interface Project {
    id: string;
    name: string;
    description?: string;
    startDate?: string;
    endDate?: string;
    organization: Organization;
    members: Member[];
    createdAt: string;
    updatedAt: string;
    createdBy?: Member;
    updatedBy?: Member;
}