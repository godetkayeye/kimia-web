import {Currency} from './currency';
import {Department} from './department';
import {Article} from './article';
import {Organization} from "./organization";

export interface ArticleDepartmentPackage {
    id: number;
    quantity: number;
    amount: number;
    margin: number;
}

export interface Control {
    variable: string;
    type: string;
    value: number;
    amount: number;
}

export interface ArticleDepartment {
    id: string | number;
    name: string | null;
    label: string | null;
    article: Article;
    quantity: number | null;
    margin: number | null;
    barcode: string | null;
    price: number;
    salePrice: number;
    basePrice: number;
    currency: Currency;
    department: Department | string; // ID du département
    isActive: boolean;
    isPackage: boolean;
    isPromote: boolean;
    packageStartedAt: Date | null;
    packageEndedAt: Date | null;
    controls: Control[] | null;
    articleDepartmentPackages: ArticleDepartmentPackage[];
    createdAt: Date;
    isTaxable: boolean;
    description?: string;
    stock?: number;
}

export interface CreateArticleDepartmentInput {
    name?: string;
    label: string;
    price: number;
    margin: number;
    currency: string; // ID de la currency
    department: string; // ID du département
    article?: string; // ID de l'article
    isPackage?: boolean;
    controls?: Control[];
}

export interface UpdateArticleDepartmentInput {
    name?: string;
    label?: string;
    price?: number;
    margin?: number;
    quantity?: number;
    isActive?: boolean;
    controls?: Control[];
}