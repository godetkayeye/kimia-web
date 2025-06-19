import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_ENDPOINT } from '@/config/constants';

export const cardDesignApi = createApi({
  reducerPath: 'cardDesignApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: API_ENDPOINT,
    credentials: 'include',
  }),
  tagTypes: ['CardDesign'],
  endpoints: (builder) => ({
    getCardDesigns: builder.query({
      query: (params) => ({
        url: '/card-designs',
        params,
      }),
      providesTags: ['CardDesign'],
    }),
    getCardDesign: builder.query({
      query: (id) => `/card-designs/${id}`,
      providesTags: (result, error, id) => [{ type: 'CardDesign', id }],
    }),
    createCardDesign: builder.mutation({
      query: (data) => ({
        url: '/card-designs',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['CardDesign'],
    }),
    updateCardDesign: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/card-designs/${id}`,
        method: 'PUT',
        body: formData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'CardDesign', id },
        'CardDesign',
      ],
    }),
    deleteCardDesign: builder.mutation({
      query: (id) => ({
        url: `/card-designs/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['CardDesign'],
    }),
  }),
});

export const {
  useGetCardDesignsQuery,
  useGetCardDesignQuery,
  useCreateCardDesignMutation,
  useUpdateCardDesignMutation,
  useDeleteCardDesignMutation,
} = cardDesignApi;