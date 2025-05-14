import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@core/services/baseQuery";

export const documentQuery = createApi({
    reducerPath: 'documentQuery',
    baseQuery,
    tagTypes: [
        'Documents',
        'Document',
        'StatResources',
        'DocumentComments',
        'DocumentActivities',
        'DocumentAssignments',
        'Notifications'
    ],
    endpoints: (builder) => ({
        getDocuments: builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {'order[createdAt]': 'desc'}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/documents?${queryParams}`
            },
            providesTags: ['Documents'],
        }),
        getDocument: builder.query<any, any>({
            query: (id) => `/documents/${id}`,
            providesTags: ['Document'],
        }),
        getDocumentComments: builder.query<any, { id: string; filters?: Record<string, any> }>({
            query: ({id, filters}) => {
                const defaultFilters = {'order[updatedAt]': 'asc'}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/documents/${id}/comments?${queryParams}`
            },
            providesTags: ['DocumentComments'],
        }),
        getDocumentActivities: builder.query<any, { id: string; filters?: Record<string, any> }>({
            query: ({id, filters}) => {
                const defaultFilters = {'order[createdAt]': 'asc'}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/documents/${id}/activities?${queryParams}`
            },
            providesTags: ['DocumentActivities'],
        }),
        getDocumentAssignments: builder.query<any, { id: string; filters?: Record<string, any> }>({
            query: ({id, filters}) => {
                const defaultFilters = {'order[createdAt]': 'asc'}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/documents/${id}/assignments?${queryParams}`
            },
            providesTags: ['DocumentAssignments'],
        }),
        createDocument: builder.mutation({
            query: (data) => ({
                url: '/documents',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Documents', 'StatResources']
        }),
        uploadDocument: builder.mutation({
            query: (data) => ({
                url: '/documents/upload',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Documents', 'Document']
        }),
        createDocumentComment: builder.mutation({
            query: (data) => ({
                url: '/comments',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Document', 'DocumentComments', 'DocumentActivities']
        }),
        createDocumentAssignment: builder.mutation({
            query: (data) => ({
                url: '/assignments',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Document', 'DocumentAssignments', 'DocumentActivities']
        }),
        updateDocument: builder.mutation({
            query: ({id, data}) => ({
                url: `/documents/${id}`,
                method: 'PATCH',
                headers: {'Content-Type': 'application/merge-patch+json'},
                body: JSON.stringify(data),
            }),
            invalidatesTags: ['Document', 'DocumentActivities']
        }),
        executeAction: builder.mutation({
            query: (data) => ({
                url: '/actions/execute',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Documents', 'Document', 'DocumentActivities', 'StatResources', 'Notifications']
        })
    }),
});

export const {
    useGetDocumentsQuery,
    useLazyGetDocumentsQuery,
    useGetDocumentQuery,
    useGetDocumentCommentsQuery,
    useGetDocumentActivitiesQuery,
    useGetDocumentAssignmentsQuery,
    useCreateDocumentMutation,
    useUploadDocumentMutation,
    useCreateDocumentCommentMutation,
    useCreateDocumentAssignmentMutation,
    useUpdateDocumentMutation,
    useExecuteActionMutation
} = documentQuery;
