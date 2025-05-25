import { Currency } from './currency';
import {ArticleCategory} from "@core/types/article-category";
import {Attachment} from "@core/types";
import {BarcodeTypeEnum} from "@core/config/enums.ts";
import {Member} from "@core/types/member.ts";
import {ArticleDepartment} from "@core/types/article-department.ts";

export interface ArticleColor {
    name?: string;
    code?: string;
}

export interface Article {
    id: number;
    slug?: string;
    name: string;
    description?: string;
    price: number;
    currentPrice: number;
    imageId?: number;
    image?: Attachment;
    images?: Attachment[];
    colors?: ArticleColor[];
    sizes?: number[];
    currency: Currency;
    categories: ArticleCategory[];
    isActive: boolean;
    isVisible: boolean;
    isFeatured: boolean;
    isComposite: boolean;
    isPromote: boolean;
    promotePrice: number;
    promoteStartDate?: Date | string;
    promoteEndDate?: Date | string;
    type: ArticleTypeEnum;
    unit: ArticleUnitEnum;
    status: ArticleStatusEnum;
    quantity?: number;
    alertQuantity?: number;
    seo?: {
        title?: string;
        description?: string;
        keywords?: string;
        url?: string;
    };
    isFreeShipping?: boolean;
    isShippingLocation?: boolean;
    shippingPrice?: number;
    shippingLocations?: ShippingLocation[];
    externalUrl?: string;
    reference?: string;
    sku?: string;
    dimensions?: {
        length?: number;
        width?: number;
        height?: number;
    };
    weight?: number;
    barcode?: string;
    barcodeType?: BarcodeTypeEnum;
    isBarcodeGenerated?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    createdBy?: Member;
    updatedBy?: Member;
    composition?: ArticleComposition[];
    variants?: ArticleVariant[];
    variantOptions: string[];
}

export interface ArticleComposition {
    id: number;
    parent?: Article;
    child: Article;
    quantity: number;
    description?: string;
}

export interface ArticleCombination {
    id?: number
    article: ArticleDepartment;
    quantity: number;
    category: ArticleCategory;
}

export interface ArticleVariant {
    label: ArticleVariantEnum;
    value: string;
}

export interface ArticleCollection {
    id: number;
    isActive: boolean;
}

export interface ShippingLocation {
    name: string;
    charge: number;
}


export enum ArticleUnitEnum {
    ARTICLE = 'article',
    PIECE = 'piece',
    LITER = 'liter',
    METER = 'meter',
    KILOGRAM = 'kilogram',
    GRAM = 'gram',
    HOUR = 'hour',
    DAY = 'day',
    MONTH = 'month',
    YEAR = 'year'
}

export enum ArticleTypeEnum {
    PHYSICAL = 'physical',
    SERVICE = 'service',
    SUBSCRIPTION = 'subscription'
}

export enum ArticleStatusEnum {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    DISCONTINUED = 'discontinued',
    OUT_OF_STOCK = 'out_of_stock'
}

export enum ArticleVariantEnum {
    COLOR = 'COLOR',
    SIZE = 'SIZE',
    STYLE = 'STYLE',
    MATERIAL = 'MATERIAL',
    OTHER = 'OTHER'
}