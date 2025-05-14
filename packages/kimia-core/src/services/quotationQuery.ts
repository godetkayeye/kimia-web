import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@core/services/baseQuery.ts";

export const quotationQuery = createApi({
    reducerPath: 'quotationQuery',
    baseQuery,
    tagTypes: ['Quotations', 'Permissions', 'Quotation'],
    endpoints: (builder) => ({
        getQuotations:builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/quotations?${queryParams}`
            },
            providesTags: ['Quotations'],
        }),
        createQuotation: builder.mutation({
            query: (data) => ({
                url: '/quotations',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Quotations']
        }),
        updateQuotation: builder.mutation({
            query: ({id, data}) => ({
                url: `/quotations/${id}`,
                method: 'PATCH',
                headers: {'Content-Type': 'application/merge-patch+json'},
                body: JSON.stringify(data),
            }),
            invalidatesTags: ['Quotations'],
        }),
        uploadQuotation: builder.mutation({
            query: (data) => ({
                url: '/documents/upload',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Quotations', 'Quotation']
        }),
    }),
});

export const {useGetQuotationsQuery, useCreateQuotationMutation, useUpdateQuotationMutation, useUploadQuotationMutation} = quotationQuery;