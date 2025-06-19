import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';
import { Box, BoxOperation } from '@core/types/box';

export const boxQuery = createApi({
    reducerPath: 'boxesQuery',
    baseQuery,
    tagTypes: ['Boxes', 'BoxOperations', 'Box'],
    endpoints: (builder) => ({
        getBoxes: builder.query<Box[], void>({
            query: () => '/boxes',
            providesTags: ['Boxes']
        }),

        getBox: builder.query<Box, string>({
            query: (id) => `/boxes/${id}`,
            providesTags: (result, error, id) => [{ type: 'Boxes', id }]
        }),

        createBox: builder.mutation({
            query: (formData) => ({
                url: '/boxes',
                method: 'POST',
                body: formData,
                headers: {
                    'x-is-formdata': '1',
                    'Content-Type': 'multipart/form-data'
                },
                formData: true,
            }),
            invalidatesTags: ['Boxes']
        }),

        updateBox: builder.mutation({
            query: ({id, data}) => ({
                url: `/boxes/${id}`,
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/merge-patch+json'
                },
                body: JSON.stringify(data),
            }),
            invalidatesTags: ['Boxes', 'Box']
        }),

        deleteBox: builder.mutation<void, string>({
            query: (id) => ({
                url: `/boxes/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Boxes']
        }),

        getBoxOperations: builder.query<BoxOperation[], string>({
            query: (boxId) => `/boxes/${boxId}/operations`,
            providesTags: ['BoxOperations']
        }),
    }),
});

export const {
    useGetBoxesQuery,
    useGetBoxQuery,
    useCreateBoxMutation,
    useUpdateBoxMutation,
    useDeleteBoxMutation,
    useGetBoxOperationsQuery,
} = boxQuery;