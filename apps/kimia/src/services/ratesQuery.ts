import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@/services/baseQuery";
import {setRates} from '@/store/rates';

export const ratesQuery = createApi({
    reducerPath: 'ratesQuery',
    baseQuery,
    tagTypes: ['Rates'],
    endpoints: (builder) => ({
        getRates: builder.query({
            query: () => '/rates',
            providesTags: ['Rates'],
            async onQueryStarted(arg, {dispatch, queryFulfilled}) {
                try {
                    const {data} = await queryFulfilled;
                    dispatch(setRates(data));
                } catch (error) {
                    console.error('Login organization faild: ', error);
                }
            },
        }),
    }),
});

export const {
    useGetRatesQuery
} = ratesQuery;
