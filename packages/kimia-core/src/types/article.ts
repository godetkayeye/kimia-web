import { Currency } from './currency';
import {Thumbnail} from "@/types/index.ts";

export interface ArticleColor {
    name?: string;
    code?: string;
}

export interface Article {
    id: number;
    slug?: string;
    title: string;
    description?: string;
    price: number;
    sale_price?: number;
    thumbnail: string;
    colors?: ArticleColor[];
    sizes?: number[];
    currency: Currency;
}

export interface PosArticle {
    id: number;
    name: string;
    description: string;
    image: string;
    price: number;
    salePrice: number;
    quantity: number;
    size: number;
    discount?: number;
}

export interface ArticleCollection {
    id: number;
    isActive: boolean;
}

export interface ProductArticle {
    isActive: boolean;
    shortcode: string;
    thumbnails: Thumbnail[];
    collections: ArticleCollection[];
}
