import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '@core/services/baseQuery';

export const departmentActionQuery = createApi({
  reducerPath: 'departmentActionQuery',
  baseQuery,
  tagTypes: ['DepartmentActions', 'DepartmentAction'],
  endpoints: (builder) => ({
    getDepartmentActions: builder.query({
      query: (params) => ({
        url: '/department_actions',
        params
      }),
      providesTags: ['DepartmentActions']
    }),
    getDepartmentAction: builder.query({
      query: (id) => `/department_actions/${id}`,
      providesTags: (result, error, id) => [{ type: 'DepartmentAction', id }]
    }),
    getDepartmentActionByCode: builder.query({
      query: (code) => `/department_actions/by-code/${code}`,
      providesTags: (result, error, code) => [{ type: 'DepartmentAction', id: `code-${code}` }]
    }),
    createDepartmentAction: builder.mutation({
      query: (data) => ({
        url: '/department_actions',
        method: 'POST',
        body: data
      }),
      invalidatesTags: ['DepartmentActions']
    }),
    updateDepartmentAction: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/department_actions/${id}`,
        method: 'PATCH',
        body: data
      }),
      invalidatesTags: (result, error, { id }) => [
        'DepartmentActions',
        { type: 'DepartmentAction', id }
      ]
    }),
    deleteDepartmentAction: builder.mutation({
      query: (id) => ({
        url: `/department_actions/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['DepartmentActions']
    }),
    activateDepartmentAction: builder.mutation({
      query: (id) => ({
        url: `/department_actions/${id}/activate`,
        method: 'PATCH'
      }),
      invalidatesTags: (result, error, id) => [
        'DepartmentActions',
        { type: 'DepartmentAction', id }
      ]
    }),
    deactivateDepartmentAction: builder.mutation({
      query: (id) => ({
        url: `/department_actions/${id}/deactivate`,
        method: 'PATCH'
      }),
      invalidatesTags: (result, error, id) => [
        'DepartmentActions',
        { type: 'DepartmentAction', id }
      ]
    })
  })
});

export const {
  useGetDepartmentActionsQuery,
  useGetDepartmentActionQuery,
  useGetDepartmentActionByCodeQuery,
  useCreateDepartmentActionMutation,
  useUpdateDepartmentActionMutation,
  useDeleteDepartmentActionMutation,
  useActivateDepartmentActionMutation,
  useDeactivateDepartmentActionMutation
} = departmentActionQuery;