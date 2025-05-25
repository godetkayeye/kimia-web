import { z } from 'zod';
import { messages } from '@core/config/messages';
import { fileSchema } from './common-rules';
import {ArticleStatusEnum, ArticleTypeEnum, ArticleUnitEnum} from "@core/types/article";
import {BarcodeTypeEnum} from "@core/config/enums";

export const articleSchema = z.object({
  name: z.string().min(1, 'Le nom est requis'),
  description: z.string().optional().nullable(),
  price: z.number().min(0, 'Le prix doit être positif'),
  isPromote: z.boolean().default(false),
  promotePrice: z.number().optional().nullable(),
  currency: z.string().min(1, 'La devise est requise'),
  quantity: z.number().optional().nullable(),
  alertQuantity: z.number().optional().nullable(),
  unit: z.nativeEnum(ArticleUnitEnum).optional().nullable(),
  type: z.nativeEnum(ArticleTypeEnum),
  categories: z.array(z.string()).default([]),
  reference: z.string().optional().nullable(),
  sku: z.string().optional().nullable(),
  isVisible: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  dimensions: z.object({
    length: z.number().optional().nullable(),
    width: z.number().optional().nullable(),
    height: z.number().optional().nullable(),
  }).optional().nullable(),
  weight: z.number().optional().nullable(),
  barcode: z.string().optional().nullable(),
  barcodeType: z.nativeEnum(BarcodeTypeEnum).optional().nullable(),
  generateBarcode: z.boolean().default(false),
  isBarcodeGenerated: z.boolean().default(false),
  isComposite: z.boolean().default(false),
  status: z.nativeEnum(ArticleStatusEnum).default(ArticleStatusEnum.ACTIVE),
  mainImageId: z.any().default(0),
  images: z.array(z.any()).optional(),
  tags: z.array(z.string()).optional(),
  seo: z.object({
    title: z.string().optional().nullable(),
    description: z.string().optional().nullable(),
    keywords: z.string().optional().nullable(),
    url: z.string().optional().nullable()
  }).optional().nullable(),
  shipping: z.object({
    weight: z.number().optional().nullable(),
    width: z.number().optional().nullable(),
    height: z.number().optional().nullable(),
    length: z.number().optional().nullable()
  }).optional().nullable(),
  variants: z.array(z.any()).optional()
});

export type CreateArticleInput = z.infer<typeof articleSchema>;
