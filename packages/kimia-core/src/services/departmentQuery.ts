import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';
import { Department, CreateDepartmentDto, UpdateDepartmentDto } from '@core/types/department';

export const departmentQuery = createApi({
    reducerPath: 'departmentsQuery',
    baseQuery,
    tagTypes: ['Departments'],
    endpoints: (builder) => ({
        getDepartments: builder.query<Department[], void>({
            query: () => '/departments',
            providesTags: ['Departments']
        }),

        getDepartment: builder.query<Department, number>({
            query: (id) => `/departments/${id}`,
            providesTags: (result, error, id) => [{ type: 'Departments', id }]
        }),

        createDepartment: builder.mutation<Department, CreateDepartmentDto>({
            query: (department) => ({
                url: '/departments',
                method: 'POST',
                body: department,
            }),
            invalidatesTags: ['Departments']
        }),

        updateDepartment: builder.mutation<Department, UpdateDepartmentDto>({
            query: ({ id, ...data }) => ({
                url: `/departments/${id}`,
                method: 'PATCH',
                headers: { 'Content-Type': 'application/merge-patch+json' },
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [{ type: 'Departments', id }]
        }),

        deleteDepartment: builder.mutation<void, number>({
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
            invalidatesTags: (result: any, error: any, { id }: { id: string }) => [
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