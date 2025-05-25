import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@core/services/baseQuery";

export const documentTypeQuery = createApi({
    reducerPath: 'documentTypeQuery',
    baseQuery,
    tagTypes: ['DocumentTypes', 'DocumentType'],
    endpoints: (builder) => ({
        getDocumentTypes: builder.query<any, void>({
            query: () => '/document_types',
            providesTags: ['DocumentTypes'],
        }),
        getDocumentType: builder.query<any, string>({
            query: (id) => `/document_types/${id}`,
            providesTags: (result, error, id) => [{ type: 'DocumentType', id }],
        }),
        createDocumentType: builder.mutation({
            query: (data) => ({
                url: '/document_types',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['DocumentTypes']
        }),
        updateDocumentType: builder.mutation({
            query: ({id, data}) => ({
                url: `/document_types/${id}`,
                method: 'PATCH',
                body: data,
            }),
            invalidatesTags: (result, error, {id}) => [
                { type: 'DocumentType', id },
                'DocumentTypes'
            ]
        }),
        deleteDocumentType: builder.mutation({
            query: (id) => ({
                url: `/document_types/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['DocumentTypes']
        }),
    }),
});

export const {
    useGetDocumentTypesQuery,
    useGetDocumentTypeQuery,
    useCreateDocumentTypeMutation,
    useUpdateDocumentTypeMutation,
    useDeleteDocumentTypeMutation,
} = documentTypeQuery;