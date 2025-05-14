import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';
import { DepartmentType } from '@core/types/department';

export interface CreateDepartmentTypeDto {
    name: string;
    description?: string;
    isActive?: boolean;
}

export interface UpdateDepartmentTypeDto {
    name?: string;
    description?: string;
    isActive?: boolean;
}

export const departmentTypeQuery = createApi({
    reducerPath: 'departmentTypesQuery',
    baseQuery,
    tagTypes: ['DepartmentTypes'],
    endpoints: (builder) => ({
        getDepartmentTypes: builder.query<DepartmentType[], void>({
            query: () => '/department_types',
            providesTags: ['DepartmentTypes']
        }),

        getDepartmentTypeById: builder.query<DepartmentType, string>({
            query: (id) => `/department_types/${id}`,
            providesTags: (result, error, id) => [{ type: 'DepartmentTypes', id }]
        }),

        createDepartmentType: builder.mutation<DepartmentType, CreateDepartmentTypeDto>({
            query: (data) => ({
                url: '/department_types',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['DepartmentTypes']
        }),

        updateDepartmentType: builder.mutation<DepartmentType, { id: string; data: UpdateDepartmentTypeDto }>({
            query: ({ id, data }) => ({
                url: `/department_types/${id}`,
                method: 'PATCH',
                headers: { 'Content-Type': 'application/merge-patch+json' },
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [{ type: 'DepartmentTypes', id }]
        }),

        deleteDepartmentType: builder.mutation<void, string>({
            query: (id) => ({
                url: `/department_types/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['DepartmentTypes']
        }),
    }),
});

export const {
    useGetDepartmentTypesQuery,
    useGetDepartmentTypeByIdQuery,
    useCreateDepartmentTypeMutation,
    useUpdateDepartmentTypeMutation,
    useDeleteDepartmentTypeMutation,
} = departmentTypeQuery;