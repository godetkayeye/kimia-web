import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from "@core/services/baseQuery";
import {BoxOperation, CreateBoxOperationDto, UpdateBoxOperationDto} from '@core/types/box';

interface BoxOperationFilters {
  'box.id'?: string;
  'type'?: string;
  'createdAt[before]'?: string;
  'createdAt[after]'?: string;
  'order[createdAt]'?: 'asc' | 'desc';
  page?: number;
}

export const boxOperationQuery = createApi({
  reducerPath: 'boxOperationsQuery',
  baseQuery,
  tagTypes: ['BoxOperations'],
  endpoints: (builder) => ({
    getBoxOperations: builder.query<BoxOperation[], { filters?: BoxOperationFilters }>({
      query: ({ filters }) => {
        const defaultFilters = { 'order[createdAt]': 'desc' };
        const queryParams = buildQueryParams(defaultFilters, filters);
        return `/box_operations?${queryParams}`;
      },
      providesTags: ['BoxOperations'],
    }),
    
    getBoxOperation: builder.query<BoxOperation, string>({
      query: (id) => `/box_operations/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'BoxOperations', id }],
    }),

    createBoxOperation: builder.mutation<CreateBoxOperationDto, Partial<CreateBoxOperationDto>>({
      query: (data) => ({
        url: '/box_operations',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['BoxOperations'],
    }),

    updateBoxOperation: builder.mutation<UpdateBoxOperationDto, { id: string; data: Partial<UpdateBoxOperationDto> }>({
      query: ({ id, data }) => ({
        url: `/box_operations/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'BoxOperations', id }],
    }),

    deleteBoxOperation: builder.mutation<void, string>({
      query: (id) => ({
        url: `/box_operations/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['BoxOperations'],
    }),
  }),
});

export const {
  useGetBoxOperationsQuery,
  useGetBoxOperationQuery,
  useCreateBoxOperationMutation,
  useUpdateBoxOperationMutation,
  useDeleteBoxOperationMutation
} = boxOperationQuery;