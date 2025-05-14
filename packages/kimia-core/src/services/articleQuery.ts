import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@core/services/baseQuery";

export const articleQuery = createApi({
    reducerPath: 'articlesQuery',
    baseQuery,
    tagTypes: ['Articles'],
    endpoints: (builder) => ({
        getArticles: builder.query({
            query: () => `/articles`,
            providesTags: ['Articles'],
        })
    }),
});

export const {
    useGetArticlesQuery
} = articleQuery;