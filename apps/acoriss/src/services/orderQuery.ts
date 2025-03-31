import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@/services/baseQuery";
// import {createOrder, setOrders} from '@/store/order/ordersSlice';

export const orderQuery = createApi({
    reducerPath: 'orderQuery',
    baseQuery,
    tagTypes: ['Orders', 'Order'],
    endpoints: (builder) => ({
        getOrders: builder.query({
            query: () => '/orders',
            providesTags: ['Orders'],
            async onQueryStarted(arg, {dispatch, queryFulfilled}) {
                try {
                    const {data} = await queryFulfilled
                    // dispatch(setOrders(data))
                } catch (e) {
                    console.log(e)
                }
            },
        }),
        getOrder: builder.query<any, string>({
            query: (id) => `/orders/${id}`,
            providesTags: ['Order'],
        }),
        createOrder: builder.mutation({
            query: (data) => ({
                url: '/orders',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Orders'],
            async onQueryStarted(arg, {dispatch, queryFulfilled}) {
                const {data} = await queryFulfilled;
                // dispatch(createOrder(data));
            },
        }),
    }),
});

export const {
    useGetOrdersQuery,
    useGetOrderQuery,
    useCreateOrderMutation
} = orderQuery;
