import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from './baseQuery';
import { Zone, CreateZoneDto, UpdateZoneDto } from '@core/types/zone';

export const zoneQuery = createApi({
    reducerPath: 'zonesQuery',
    baseQuery,
    tagTypes: ['Zones', 'Zone', 'DeliveryZones', 'DeliveryZone'],
    endpoints: (builder) => ({
        getZones: builder.query<Zone[], { filters?: Record<string, any> }>({
            query: ({ filters }) => {
                const defaultFilters = { 'order[name]': 'asc' };
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/zones?${queryParams}`;
            },
            providesTags: ['Zones']
        }),

        getZone: builder.query<Zone, string>({
            query: (id) => `/zones/${id}`,
            providesTags: (result, error, id) => [{ type: 'Zone', id }]
        }),

        createZone: builder.mutation<Zone, CreateZoneDto>({
            query: (zone) => ({
                url: '/zones',
                method: 'POST',
                body: zone,
            }),
            invalidatesTags: ['Zones']
        }),

        updateZone: builder.mutation<Zone, { id: string; data: UpdateZoneDto }>({
            query: ({ id, data }) => ({
                url: `/zones/${id}`,
                method: 'PATCH',
                headers: { 'Content-Type': 'application/merge-patch+json' },
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [{ type: 'Zones', id }, 'Zones']
        }),

        deleteZone: builder.mutation<void, string>({
            query: (id) => ({
                url: `/zones/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Zones']
        }),
        getDeliveryZones: builder.query<Zone[], { filters?: Record<string, any> }>({
            query: ({ filters } = {}) => {
                const defaultFilters = {
                    'order[name]': 'asc',
                    'deliveryZoneType[exists]': true
                };
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/zones?${queryParams}`;
            },
            providesTags: ['DeliveryZones']
        }),

        getDeliveryZone: builder.query<Zone, string>({
            query: (id) => `/zones/${id}`,
            providesTags: (result, error, id) => [{ type: 'DeliveryZone', id }]
        }),
    }),
});

export const {
    useGetZonesQuery,
    useGetZoneQuery,
    useCreateZoneMutation,
    useUpdateZoneMutation,
    useDeleteZoneMutation,
    useGetDeliveryZonesQuery,
    useGetDeliveryZoneQuery
} = zoneQuery;