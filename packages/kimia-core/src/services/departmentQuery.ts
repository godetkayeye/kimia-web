import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from './baseQuery';
import { Department, CreateDepartmentDto, UpdateDepartmentDto } from '@core/types/department';
import { CreateDepartmentInput } from '@core/validators/create-department.schema.ts'

export const departmentQuery = createApi({
    reducerPath: 'departmentsQuery',
    baseQuery,
    tagTypes: ['Departments', 'Department'],
    endpoints: (builder) => ({
        getDepartments: builder.query<Department[], { filters?: Record<string, any> }>({
            query: ({ filters } = {}) => {
                const defaultFilters = { 'order[name]': 'asc' };
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/departments?${queryParams}`;
            },
            providesTags: ['Departments']
        }),

        getDepartment: builder.query<Department, string>({
            query: (id) => `/departments/${id}`,
            providesTags: (result, error, id) => [{ type: 'Department', id }]
        }),

        createDepartment: builder.mutation<Department, CreateDepartmentInput>({
            query: (department) => ({
                url: '/departments',
                method: 'POST',
                body: department,
            }),
            invalidatesTags: ['Departments']
        }),

        updateDepartment: builder.mutation<Department, { id: string; data: CreateDepartmentInput }>({
            query: ({ id, data }) => ({
                url: `/departments/${id}`,
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/merge-patch+json'
                },
                body: JSON.stringify(data),
            }),
            invalidatesTags: (result, error, { id }) => [{ type: 'Department', id }, 'Departments']
        }),

        deleteDepartment: builder.mutation<void, string>({
            query: (id) => ({
                url: `/departments/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Departments']
        }),

        bookDepartment: builder.mutation<Department, { id: string; clientId: string }>({
            query: ({ id, clientId }) => ({
                url: `/departments/${id}/book`,
                method: 'POST',
                body: { clientId },
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Departments', id: 'LIST' },
                { type: 'Department', id }
            ],
        }),

        cancelDepartmentBooking: builder.mutation<Department, string>({
            query: (id) => ({
                url: `/departments/${id}/cancel-booking`,
                method: 'POST',
            }),
            invalidatesTags: (result, error, id) => [
                { type: 'Departments', id: 'LIST' },
                { type: 'Department', id }
            ],
        }),
    }),
});

export const {
    useGetDepartmentsQuery,
    useGetDepartmentQuery,
    useCreateDepartmentMutation,
    useUpdateDepartmentMutation,
    useDeleteDepartmentMutation,
    useBookDepartmentMutation,
    useCancelDepartmentBookingMutation,
} = departmentQuery;