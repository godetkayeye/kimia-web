
export enum ContractType {
    CDI = 'cdi',
    CDD = 'cdd',
    STAGE = 'stage',
    FREELANCE = 'freelance',
    INTERIM = 'interim',
    APPRENTICESHIP = 'apprenticeship',
    CONTRACTOR = 'contractor',
}

export interface Contract {
    id: string;
    type: ContractType;
    startDate: string;
    endDate?: string;
    salary?: number;
    salaryCurrency?: string;
    position?: string;
    description?: string;
    isActive: boolean;
    member: string;
    createdAt: string;
    updatedAt?: string;
}

export interface CreateContractDto {
    type: ContractType;
    startDate: string;
    endDate?: string;
    salary?: number;
    salaryCurrency?: string;
    position?: string;
    description?: string;
    isActive: boolean;
    member: string;
}

export interface UpdateContractDto {
    type?: ContractType;
    startDate?: string;
    endDate?: string;
    salary?: number;
    salaryCurrency?: string;
    position?: string;
    description?: string;
    isActive?: boolean;
}