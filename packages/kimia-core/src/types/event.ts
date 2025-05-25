import { Organization } from './organization';
import { Member } from './member';

export interface Event {
    id: string;
    title: string;
    description?: string;
    startDate: string;
    endDate: string;
    location?: string;
    organization: Organization;
    createdAt: string;
    updatedAt: string;
    createdBy?: Member;
    updatedBy?: Member;
}