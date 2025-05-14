export interface Profile {
    id: string;
    label: string;
    description?: string;
    permissions: string[];
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface Permission {
    role: string;
    label: string;
}