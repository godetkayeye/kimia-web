import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';
import { Box, BoxOperation, CreateBoxDto, UpdateBoxDto } from '@core/types/box';

export const boxQuery = createApi({
    reducerPath: 'boxesQuery',
    baseQuery,
    tagTypes: ['Boxes', 'BoxOperations'],
    endpoints: (builder) => ({
        getBoxes: builder.query<Box[], void>({
            query: () => '/boxes',
            providesTags: ['Boxes']
        }),

        getBox: builder.query<Box, string>({
            query: (id) => `/boxes/${id}`,
            providesTags: (result, error, id) => [{ type: 'Boxes', id }]
        }),

        createBox: builder.mutation<Box, CreateBoxDto>({
            query: (data) => {
                const formData = new FormData();
                Object.entries(data).forEach(([key, value]) => {
                    if (key === 'logo' && value instanceof File) {
                        formData.append('logo', value);
                    } else if (key === 'initialBalances' || key === 'allowedCurrencies') {
                        formData.append(key, JSON.stringify(value));
                    } else {
                        formData.append(key, value as string);
                    }
                });

                return {
                    url: '/boxes',
                    method: 'POST',
                    body: formData,
                };
            },
            invalidatesTags: ['Boxes']
        }),

        updateBox: builder.mutation<Box, UpdateBoxDto>({
            query: ({ id, ...data }) => {
                const formData = new FormData();
                Object.entries(data).forEach(([key, value]) => {
                    if (key === 'logo' && value instanceof File) {
                        formData.append('logo', value);
                    } else {
                        formData.append(key, value as string);
                    }
                });

                return {
                    url: `/boxes/${id}`,
                    method: 'PATCH',
                    body: formData,
                };
            },
            invalidatesTags: (result, error, { id }) => [{ type: 'Boxes', id }]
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