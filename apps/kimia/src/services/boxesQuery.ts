import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from "@/services/baseQuery";

export const boxesQuery = createApi({
  reducerPath: 'boxesQuery',
  baseQuery,
  tagTypes: ['Boxes'],
  endpoints: (builder) => ({
    getBoxes: builder.query({
      query: () => `/boxes`,
      providesTags: ['Boxes'],
    }),
    getBox: builder.query({
      query: (id) => `/boxes/${id}`,
      providesTags: (result, error, id) => [{ type: 'Boxes', id }],
    }),
    createBox: builder.mutation({
      query: (data) => ({
        url: '/boxes',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Boxes'],
    }),
    updateBox: builder.mutation({
      query: ({ id, data }) => ({
        url: `/boxes/${id}`,
        method: 'PATCH',
        headers: {'Content-Type': 'application/merge-patch+json'},
        body: JSON.stringify(data),
      }),
      invalidatesTags: ['Boxes'],
    }),
    deleteBox: builder.mutation({
      query: (id) => ({
        url: `/boxes/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Boxes'],
    }),
  }),
});

export const {
  useGetBoxesQuery,
  useGetBoxQuery,
  useCreateBoxMutation,
  useUpdateBoxMutation,
  useDeleteBoxMutation
} = boxesQuery;