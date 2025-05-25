import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from './baseQuery';
import { Article } from '@core/types/article';

export const articleQuery = createApi({
  reducerPath: 'articleQuery',
  baseQuery,
  tagTypes: ['Articles', 'Article'],
  endpoints: (builder) => ({
    getArticles: builder.query<Article[], { filters?: Record<string | number, any> }>({
      query: ({ filters }) => {
        const defaultFilters = { 'order[createdAt]': 'desc' };
        const queryParams = buildQueryParams(defaultFilters, filters);
        return `/articles?${queryParams}`;
      },
      providesTags: ['Articles']
    }),
    getArticle: builder.query<Article, string | number>({
      query: (id) => `/articles/${id}`,
      providesTags: ['Article'],
    }),
    createArticle: builder.mutation<Article, FormData>({
      query: (data) => ({
        url: '/articles',
        method: 'POST',
        body: data,
        headers: {
          'x-is-formdata': '1'
        },
        formData: true,
      }),
      invalidatesTags: ['Articles'],
    }),
    updateArticle: builder.mutation<Article, { id: string, data: FormData }>({
      query: ({ id, data }) => ({
        url: `/articles/${id}`,
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/merge-patch+json',
          'x-is-formdata': '1'
        },
        formData: true,
        body: data,
      }),
      invalidatesTags: ['Articles', 'Article'],
    }),
    deleteArticle: builder.mutation<void, string>({
      query: (id) => ({
        url: `/articles/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Articles'],
    }),
  }),
});

export const {
  useGetArticlesQuery,
  useGetArticleQuery,
  useCreateArticleMutation,
  useUpdateArticleMutation,
  useDeleteArticleMutation,
} = articleQuery;
