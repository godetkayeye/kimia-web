import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_ENDPOINT } from '@/config/constants';

export const cardTypeApi = createApi({
  reducerPath: 'cardTypeApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: API_ENDPOINT,
    credentials: 'include',
  }),
  tagTypes: ['CardType'],
  endpoints: (builder) => ({
    getCardTypes: builder.query({
      query: (params) => ({
        url: '/card-types',
        params,
      }),
      providesTags: ['CardType'],
    }),
    getCardType: builder.query({
      query: (id) => `/card-types/${id}`,
      providesTags: (result, error, id) => [{ type: 'CardType', id }],
    }),
    createCardType: builder.mutation({
      query: (data) => ({
        url: '/card-types',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['CardType'],
    }),
    updateCardType: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/card-types/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'CardType', id },
        'CardType',
      ],
    }),
    deleteCardType: builder.mutation({
      query: (id) => ({
        url: `/card-types/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['CardType'],
    }),
  }),
});

export const {
  useGetCardTypesQuery,
  useGetCardTypeQuery,
  useCreateCardTypeMutation,
  useUpdateCardTypeMutation,
  useDeleteCardTypeMutation,
} = cardTypeApi;