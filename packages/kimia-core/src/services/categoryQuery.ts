import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from './baseQuery';
import { Category, CreateCategoryDto, UpdateCategoryDto } from "@core/types/category";

export const categoryQuery = createApi({
    reducerPath: 'categoriesQuery',
    baseQuery,
    tagTypes: ['Categories'],
    endpoints: (builder) => ({
        getCategories: builder.query<Category[], void>({
            query: () => '/categories',
            providesTags: ['Categories']
        }),

        getCategoryById: builder.query<Category, string>({
            query: (id) => `/categories/${id}`,
            providesTags: (result, error, id) => [{ type: 'Categories', id }]
        }),

        createCategory: builder.mutation<Category, CreateCategoryDto>({
            query: (data) => {
                const formData = new FormData();
                Object.entries(data).forEach(([key, value]) => {
                    if (key === 'images' && Array.isArray(value)) {
                        value.forEach((file) => {
                            formData.append('images[]', file);
                        });
                    } else {
                        formData.append(key, value as string);
                    }
                });

                return {
                    url: '/categories',
                    method: 'POST',
                    body: formData,
                };
            },
            invalidatesTags: ['Categories']
        }),

        updateCategory: builder.mutation<Category, { id: string; data: UpdateCategoryDto }>({
            query: ({ id, data }) => {
                const formData = new FormData();
                Object.entries(data).forEach(([key, value]) => {
                    if (key === 'images' && Array.isArray(value)) {
                        value.forEach((file) => {
                            formData.append('images[]', file);
                        });
                    } else {
                        formData.append(key, value as string);
                    }
                });

                return {
                    url: `/categories/${id}`,
                    method: 'PATCH',
                    body: formData,
                };
            },
            invalidatesTags: (result, error, { id }) => [{ type: 'Categories', id }]
        }),

        deleteCategory: builder.mutation<void, string>({
            query: (id) => ({
                url: `/categories/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Categories']
        }),
    }),
});

export const {
    useGetCategoriesQuery,
    useGetCategoryByIdQuery,
    useCreateCategoryMutation,
    useUpdateCategoryMutation,
    useDeleteCategoryMutation
} = categoryQuery;