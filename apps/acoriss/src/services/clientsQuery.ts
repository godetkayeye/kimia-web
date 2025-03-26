import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from "@/services/baseQuery";

export const clientsQuery = createApi({
  reducerPath: 'clientsQuery',
  baseQuery,
  tagTypes: ['Clients'],
  endpoints: (builder) => ({
    getClients: builder.query({
      query: (params) => ({
        url: '/clients',
        params: {
          'name': params?.search,
          'phone': params?.search,
          'email': params?.search,
        }
      }),
      providesTags: ['Clients'],
    }),
  }),
});

export const {
  useGetClientsQuery
} = clientsQuery;