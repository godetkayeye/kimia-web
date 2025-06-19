import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@core/services/baseQuery.ts";

export const cardQuery = createApi({
    reducerPath: 'cardQuery',
    baseQuery,
    tagTypes: ['Cards', 'Card'],
    endpoints: (builder) => ({
        getCards: builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/cards?${queryParams}`
            },
            providesTags: ['Cards'],
        }),
        getCard: builder.query<any, string>({
            query: (id) => `/cards/${id}`,
            providesTags: ['Cards'],
        }),
        createCard: builder.mutation({
            query: (data) => ({
                url: '/cards',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Cards']
        }),
        generateCard: builder.mutation({
            query: ({id, data}) => ({
                url: `/cards/${id}/generate`,
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Cards', 'Card'],
        }),
        updateCard: builder.mutation({
            query: ({id, data}) => ({
                url: `/cards/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: ['Cards', 'Card'],
        }),
        deleteCard: builder.mutation({
            query: (id) => ({
                url: `/cards/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Cards'],
        }),
    }),
});

export const {
    useGetCardsQuery,
    useGetCardQuery,
    useCreateCardMutation,
    useGenerateCardMutation,
    useUpdateCardMutation,
    useDeleteCardMutation,
} = cardQuery;