import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@/services/baseQuery";

export const articlesQuery = createApi({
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
} = articlesQuery;