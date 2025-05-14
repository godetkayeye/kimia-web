import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from './baseQuery';
import {CreateCurrencyDto, Currency, UpdateCurrencyDto} from "@core/types/currency";

export const currencyQuery = createApi({
    reducerPath: 'currenciesQuery',
    baseQuery,
    tagTypes: ['Currencies'],
    endpoints: (builder) => ({
        getCurrencies: builder.query<Currency[], void>({
            query: () => '/currencies',
            providesTags: ['Currencies'],
        }),

        getCurrencyById: builder.query<Currency, string>({
            query: (id) => `/currencies/${id}`,
            providesTags: (result, error, id) => [{ type: 'Currencies', id }]
        }),

        createCurrency: builder.mutation<Currency, CreateCurrencyDto>({
            query: (currency) => ({
                url: '/currencies',
                method: 'POST',
                body: currency,
            }),
            invalidatesTags: ['Currencies']
        }),

        updateCurrency: builder.mutation<Currency, UpdateCurrencyDto>({
            query: ({ id, ...data }) => ({
                url: `/currencies/${id}`,
                method: 'PATCH',
                headers: { 'Content-Type': 'application/merge-patch+json' },
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [{ type: 'Currencies', id }]
        }),

        deleteCurrency: builder.mutation<void, string>({
            query: (id) => ({
                url: `/currencies/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Currencies']
        }),
    }),
});

export const {
    useGetCurrenciesQuery,
    useGetCurrencyByIdQuery,
    useCreateCurrencyMutation,
    useUpdateCurrencyMutation,
    useDeleteCurrencyMutation,
} = currencyQuery;