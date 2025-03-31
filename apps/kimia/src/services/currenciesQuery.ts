import {createApi} from "@reduxjs/toolkit/query/react";
import {baseQuery} from './baseQuery';
import {selectCurrency, setCurrencies} from "@/store/currencies";

export const currenciesQuery = createApi({
    reducerPath: 'currenciesQuery',
    baseQuery,
    tagTypes: ['Currencies'],
    endpoints: (builder) => ({
        getCurrencies: builder.query({
            query: () => '/currencies',
            providesTags: ['Currencies'],
            async onQueryStarted(arg, {dispatch, queryFulfilled}) {
                try {
                    const {data} = await queryFulfilled;
                    dispatch(setCurrencies(data));
                    if (data.length) {
                        dispatch(selectCurrency(data[0]))
                    }
                    return data
                } catch (error) {
                    console.error('Login organization faild: ', error);
                }
            },
        }),
    }),
})

export const {
    useGetCurrenciesQuery
} = currenciesQuery
