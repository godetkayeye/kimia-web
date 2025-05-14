import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from "@core/services/baseQuery";
import {Client, CreateClientDto, UpdateClientDto} from "@core/types/client";

export const clientQuery = createApi({
  reducerPath: 'clientsQuery',
  baseQuery,
  tagTypes: ['Clients', 'Client'],
  endpoints: (builder) => ({
    getClients: builder.query<Client[], { filters?: Record<string, any> }>({
      query: ({ filters }) => {
        const defaultFilters = { 'order[createdAt]': 'desc' };
        const queryParams = buildQueryParams(defaultFilters, filters);
        return `/clients?${queryParams}`;
      },
      providesTags: ['Clients'],
    }),

    getClient: builder.query<Client, string>({
      query: (id) => `/clients/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Client', id }],
    }),

    createClient: builder.mutation<Client, CreateClientDto>({
      query: (data) => ({
        url: '/clients',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Clients'],
    }),

    updateClient: builder.mutation<Client, { id: string; data: UpdateClientDto }>({
      query: ({ id, data }) => ({
        url: `/clients/${id}`,
        method: 'PATCH',
        headers: { 'Content-Type': 'application/merge-patch+json' },
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Client', id }],
    }),

    deleteClient: builder.mutation<void, string>({
      query: (id) => ({
        url: `/clients/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Clients'],
    }),

    searchClients: builder.query<Client[], string>({
      query: (search) => ({
        url: '/clients',
        params: {
          'name': search,
          'phone': search,
          'email': search,
        }
      }),
      providesTags: ['Clients'],
    }),
  }),
});

export const {
  useGetClientsQuery,
  useGetClientQuery,
  useCreateClientMutation,
  useUpdateClientMutation,
  useDeleteClientMutation,
  useSearchClientsQuery,
} = clientQuery;