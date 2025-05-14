import { Attachment } from './index';
import { Department } from './department';
import { Member } from './member';

export enum DocumentStatusEnum {
  DRAFT = 'draft',
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  ARCHIVED = 'archived',
  CANCELLED = 'cancelled'
}

export enum DocumentPriorityEnum {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent'
}

export enum DocumentTypeEnum {
  GENERAL = 'general',
  CONTRACT = 'contract',
  INVOICE = 'invoice',
  REPORT = 'report',
  FORM = 'form'
}

export interface DocumentStatus {
  id: string;
  name: string;
  code: string;
  description?: string;
  color?: string;
  isActive: boolean;
  isSystem: boolean;
  isFinal: boolean;
  allowedTransitions?: DocumentStatus[];
  createdAt: string;
  updatedAt?: string;
  createdBy?: Member;
  updatedBy?: Member;
}

export interface Document {
  id: string;
  name: string;
  description?: string;
  type: DocumentTypeEnum;
  statusEnum: DocumentStatusEnum;
  documentStatus?: DocumentStatus;
  priority: DocumentPriorityEnum;
  attachments?: Attachment[];
  department?: Department;
  organization: string;
  createdAt: string;
  updatedAt?: string;
  createdBy?: Member;
  updatedBy?: Member;
  isDeleted: boolean;
}

export interface CreateDocumentDto {
  name: string;
  description?: string;
  type?: DocumentTypeEnum;
  priority?: DocumentPriorityEnum;
  department?: string;
  file?: File;
}

export interface UpdateDocumentDto {
  name?: string;
  description?: string;
  priority?: DocumentPriorityEnum;
  department?: string;
}

export interface ChangeDocumentStatusDto {
  statusId: string;
  comment?: string;
}