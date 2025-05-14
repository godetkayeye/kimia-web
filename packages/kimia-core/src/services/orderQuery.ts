import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from "@core/services/baseQuery";
import { Order, CreateOrderDto, OrderFilters, UpdateOrderDto } from "@core/types/order";

export const orderQuery = createApi({
    reducerPath: 'orderQuery',
    baseQuery,
    tagTypes: ['Orders', 'Order', 'OrderStats'],
    endpoints: (builder) => ({
        getOrders: builder.query<Order[], { filters?: OrderFilters }>({
            query: ({ filters }) => {
                const defaultFilters = { 'order[createdAt]': 'desc' };
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/orders?${queryParams}`;
            },
            providesTags: (result) => 
                result
                    ? [
                        ...result.map(({ id }) => ({ type: 'Order' as const, id })),
                        { type: 'Orders', id: 'LIST' }
                    ]
                    : [{ type: 'Orders', id: 'LIST' }],
        }),

        getOrder: builder.query<Order, string>({
            query: (id) => `/orders/${id}`,
            providesTags: (result, error, id) => [{ type: 'Order', id }],
        }),

        createOrder: builder.mutation<Order, CreateOrderDto>({
            query: (data) => ({
                url: '/orders',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: [{ type: 'Orders', id: 'LIST' }],
        }),

        updateOrder: builder.mutation<Order, { id: string; data: UpdateOrderDto }>({
            query: ({ id, data }) => ({
                url: `/orders/${id}`,
                method: 'PATCH',
                headers: { 'Content-Type': 'application/merge-patch+json' },
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Orders', id: 'LIST' },
                { type: 'Order', id }
            ],
        }),

        deleteOrder: builder.mutation<void, string>({
            query: (id) => ({
                url: `/orders/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'Orders', id: 'LIST' }],
        }),

        startOrder: builder.mutation<Order, string>({
            query: (id) => ({
                url: `/orders/${id}/start`,
                method: 'POST',
            }),
            invalidatesTags: (result, error, id) => [
                { type: 'Orders', id: 'LIST' },
                { type: 'Order', id }
            ],
        }),

        completeOrder: builder.mutation<Order, string>({
            query: (id) => ({
                url: `/orders/${id}/over`,
                method: 'POST',
            }),
            invalidatesTags: (result, error, id) => [
                { type: 'Orders', id: 'LIST' },
                { type: 'Order', id }
            ],
        }),

        deliverOrder: builder.mutation<Order, { id: string; note?: string }>({
            query: ({ id, note }) => ({
                url: `/orders/${id}/deliver`,
                method: 'POST',
                body: note ? { note } : {},
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Orders', id: 'LIST' },
                { type: 'Order', id }
            ],
        }),

        getOrderStats: builder.query<any, void>({
            query: () => '/orders/statistics',
            providesTags: ['OrderStats'],
        }),
    }),
});

export const {
    useGetOrdersQuery,
    useGetOrderQuery,
    useCreateOrderMutation,
    useUpdateOrderMutation,
    useDeleteOrderMutation,
    useStartOrderMutation,
    useCompleteOrderMutation,
    useGetOrderStatsQuery,
    useDeliverOrderMutation,
} = orderQuery;