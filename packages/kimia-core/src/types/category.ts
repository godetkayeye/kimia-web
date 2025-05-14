import {Attachment} from "@/types";

export interface Category {
    id: string;
    name: string;
    slug: string;
    type?: string;
    description?: string;
    parentCategory?: string;
    images?: Attachment[];
    createdAt: string;
    updatedAt?: string;
    organization?: string;
    isActive: boolean;
}

export interface CreateCategoryDto {
    name: string;
    slug: string;
    type?: string;
    parentCategory?: string;
    description?: string;
    images?: Attachment[];
}

export interface UpdateCategoryDto {
    name?: string;
    slug?: string;
    type?: string;
    parentCategory?: string;
    description?: string;
    images?: Attachment[];
    isActive?: boolean;
}


