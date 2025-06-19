import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from "@core/services/baseQuery";

export interface CardDesign {
    id: string | number;
    name: string;
    description?: string;
    template?: string;
    backgroundColor?: string;
    textColor?: string;
    logo?: any;
    backgroundImage?: any;
    customCss?: string;
    createdAt?: string;
    updatedAt?: string;
}

export const cardDesignQuery = createApi({
    reducerPath: 'cardDesignQuery',
    baseQuery,
    tagTypes: ['CardDesigns', 'CardDesign'],
    endpoints: (builder) => ({
        getCardDesigns: builder.query<CardDesign[], { filters?: Record<string, any> }>({
            query: ({ filters } = {}) => {
                const defaultFilters = { 'order[name]': 'asc' };
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/card_designs?${queryParams}`;
            },
            providesTags: ['CardDesigns'],
        }),
        getCardDesign: builder.query<CardDesign, string | number>({
            query: (id) => `/card_designs/${id}`,
            providesTags: (result, error, id) => [{ type: 'CardDesign', id }],
        }),
        createCardDesign: builder.mutation<CardDesign, FormData>({
            query: (data) => ({
                url: '/card_designs',
                method: 'POST',
                body: data,
                headers: {
                    'x-is-formdata': '1'
                },
                formData: true,
            }),
            invalidatesTags: ['CardDesigns'],
        }),
        updateCardDesign: builder.mutation<CardDesign, { id: string | number; data: FormData }>({
            query: ({ id, data }) => ({
                url: `/card_designs/${id}`,
                method: 'PUT',
                body: data,
                headers: {
                    'x-is-formdata': '1'
                },
                formData: true,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'CardDesign', id },
                'CardDesigns',
            ],
        }),
        deleteCardDesign: builder.mutation<void, string | number>({
            query: (id) => ({
                url: `/card_designs/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['CardDesigns'],
        }),
    }),
});

export const {
    useGetCardDesignsQuery,
    useGetCardDesignQuery,
    useCreateCardDesignMutation,
    useUpdateCardDesignMutation,
    useDeleteCardDesignMutation,
} = cardDesignQuery;