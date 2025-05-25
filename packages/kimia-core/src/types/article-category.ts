import { Currency } from "./currency";

export interface ArticleCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  isVisible?: boolean;
  isActive?: boolean;
  displayOrder?: number;
  articlesCount?: number;
  withCombinations?: boolean;
  combinationCategories?: string[];
  combinationAmount?: number;
  combinationCurrency?: Currency;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCategoryDto {
  name: string;
  description?: string;
  icon?: string;
  isVisible?: boolean;
  isActive?: boolean;
  displayOrder?: number;
  withCombinations?: boolean;
  combinationCategories?: string[];
  combinationAmount?: number;
  combinationCurrency?: string;
}

export interface UpdateCategoryDto extends CreateCategoryDto {
  id: string;
}
