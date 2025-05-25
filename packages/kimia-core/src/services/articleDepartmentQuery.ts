import { createApi } from '@reduxjs/toolkit/query/react';
import { ArticleDepartment, CreateArticleDepartmentInput, UpdateArticleDepartmentInput } from '@core/types/article-department';
import { baseQuery, buildQueryParams } from '@core/services/baseQuery';

export const articleDepartmentQuery = createApi({
    reducerPath: 'articleDepartmentQuery',
    baseQuery,
    tagTypes: ['ArticleDepartment'],
    endpoints: (builder) => ({
        getArticleDepartments: builder.query<ArticleDepartment[], { filters?: Record<string, any> }>({
            query: ({ filters }) => {
                const defaultFilters = { 'order[createdAt]': 'desc' };
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/article_departments?${queryParams}`;
            },
            providesTags: ['ArticleDepartment'],
        }),

        getArticleDepartment: builder.query<ArticleDepartment, string>({
            query: (id) => `/article_departments/${id}`,
            providesTags: (_result, _error, id) => [{ type: 'ArticleDepartment', id }],
        }),

        createArticleDepartment: builder.mutation<ArticleDepartment, CreateArticleDepartmentInput>({
            query: (data) => ({
                url: '/article_departments',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['ArticleDepartment'],
        }),

        updateArticleDepartment: builder.mutation<ArticleDepartment, { id: string; data: UpdateArticleDepartmentInput }>({
            query: ({ id, data }) => ({
                url: `/article_departments/${id}`,
                method: 'PATCH',
                headers: { 'Content-Type': 'application/merge-patch+json' },
                body: data,
            }),
            invalidatesTags: (_result, _error, { id }) => [{ type: 'ArticleDepartment', id }],
        }),

        deleteArticleDepartment: builder.mutation<void, string>({
            query: (id) => ({
                url: `/article_departments/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['ArticleDepartment'],
        }),
    }),
});

export const {
    useGetArticleDepartmentsQuery,
    useGetArticleDepartmentQuery,
    useCreateArticleDepartmentMutation,
    useUpdateArticleDepartmentMutation,
    useDeleteArticleDepartmentMutation,
} = articleDepartmentQuery;