import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from './baseQuery';
import { Address, CreateAddressDto, UpdateAddressDto } from '@core/types/address';

export const addressQuery = createApi({
    reducerPath: 'addressesQuery',
    baseQuery,
    tagTypes: ['Addresses', 'Address'],
    endpoints: (builder) => ({
        getAddresses: builder.query<Address[], { filters?: Record<string, any> }>({
            query: ({ filters } = {}) => {
                const defaultFilters = { 'order[createdAt]': 'desc' };
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/addresses?${queryParams}`;
            },
            providesTags: ['Addresses']
        }),

        getAddress: builder.query<Address, number>({
            query: (id) => `/addresses/${id}`,
            providesTags: (result, error, id) => [{ type: 'Address', id }]
        }),

        getClientAddresses: builder.query<Address[], string>({
            query: (clientId) => `/addresses/client/${clientId}`,
            providesTags: (result, error, clientId) => [
                { type: 'Addresses', id: `client-${clientId}` }
            ]
        }),

        getMemberAddresses: builder.query<Address[], string>({
            query: (memberId) => `/addresses?member=${memberId}`,
            providesTags: (result, error, memberId) => [
                { type: 'Addresses', id: `member-${memberId}` }
            ]
        }),

        getOrganizationAddresses: builder.query<Address[], string>({
            query: (organizationId) => `/addresses?organization=${organizationId}`,
            providesTags: (result, error, organizationId) => [
                { type: 'Addresses', id: `organization-${organizationId}` }
            ]
        }),

        createAddress: builder.mutation<Address, CreateAddressDto>({
            query: (address) => ({
                url: '/addresses',
                method: 'POST',
                body: address,
            }),
            invalidatesTags: ['Addresses']
        }),

        updateAddress: builder.mutation<Address, { id: number; data: UpdateAddressDto }>({
            query: ({ id, data }) => ({
                url: `/addresses/${id}`,
                method: 'PATCH',
                headers: { 'Content-Type': 'application/merge-patch+json' },
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Address', id },
                'Addresses'
            ]
        }),

        deleteAddress: builder.mutation<void, number>({
            query: (id) => ({
                url: `/addresses/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Addresses']
        }),

        setDefaultAddress: builder.mutation<Address, number>({
            query: (id) => ({
                url: `/addresses/${id}/set-default`,
                method: 'POST',
            }),
            invalidatesTags: ['Addresses']
        }),
    }),
});

export const {
    useGetAddressesQuery,
    useGetAddressQuery,
    useGetClientAddressesQuery,
    useGetMemberAddressesQuery,
    useGetOrganizationAddressesQuery,
    useCreateAddressMutation,
    useUpdateAddressMutation,
    useDeleteAddressMutation,
    useSetDefaultAddressMutation,
} = addressQuery;