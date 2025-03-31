import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@/services/baseQuery";

export const boxOperationsQuery = createApi({
  reducerPath: 'boxOperationsQuery',
  baseQuery,
  tagTypes: ['BoxOperations'],
  endpoints: (builder) => ({
    getBoxOperations: builder.query({
      query: () => `/box_operations`,
      providesTags: ['BoxOperations'],
    }),
    createBoxOperation: builder.mutation({
      query: (data) => ({
        url: '/box_operations',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['BoxOperations'],
    }),
  }),
});

export const {
  useGetBoxOperationsQuery,
  useCreateBoxOperationMutation
} = boxOperationsQuery;