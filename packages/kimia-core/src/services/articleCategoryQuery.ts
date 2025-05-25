import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from './baseQuery';
import { ArticleCategory } from "@core/types/article-category";

export const articleCategoryQuery = createApi({
  reducerPath: 'articleCategoryQuery',
  baseQuery,
  tagTypes: ['ArticleCategories', 'ArticleCategory'],
  endpoints: (builder) => ({
    getArticleCategories: builder.query<ArticleCategory[], { filters?: Record<string, any> }>({
      query: ({ filters }): any => {
        const queryParams = buildQueryParams({}, filters);
        return {
          url: '/article_categories',
          method: 'GET',
          params: queryParams,
        };
      },
      providesTags: ['ArticleCategories']
    }),
    getArticleCategory: builder.query<ArticleCategory, string>({
      query: (id) => `/article_categories/${id}`,
      providesTags: ['ArticleCategory'],
    }),
    createArticleCategory: builder.mutation<ArticleCategory, Partial<ArticleCategory>>({
      query: (category) => ({
        url: '/article_categories',
        method: 'POST',
        body: category,
      }),
      invalidatesTags: ['ArticleCategories'],
    }),
    updateArticleCategory: builder.mutation<ArticleCategory, Partial<ArticleCategory> & { id: string }>({
      query: ({ id, ...category }) => ({
        url: `/article_categories/${id}`,
        method: 'PATCH',
        body: category,
        headers: { 'Content-Type': 'application/merge-patch+json' },
      }),
      invalidatesTags: ['ArticleCategories', 'ArticleCategory'],
    }),
    deleteArticleCategory: builder.mutation<void, string>({
      query: (id) => ({
        url: `/article_categories/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['ArticleCategories'],
    }),
    bulkCreateArticleCategories: builder.mutation<any, { categories: Partial<ArticleCategory>[] }>({
      query: (data) => ({
        url: '/article_categories/bulk',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['ArticleCategories'],
    }),
    bulkUpdateArticleCategories: builder.mutation<any, { categories: (Partial<ArticleCategory> & { id: string })[] }>({
      query: (data) => ({
        url: '/article_categories/bulk_update',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['ArticleCategories', 'ArticleCategory'],
    }),
  }),
});

export const {
  useGetArticleCategoriesQuery,
  useGetArticleCategoryQuery,
  useCreateArticleCategoryMutation,
  useUpdateArticleCategoryMutation,
  useDeleteArticleCategoryMutation,
  useBulkCreateArticleCategoriesMutation,
  useBulkUpdateArticleCategoriesMutation
} = articleCategoryQuery;