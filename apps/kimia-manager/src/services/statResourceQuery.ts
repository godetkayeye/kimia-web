import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@core/services/baseQuery";

export const statResourceQuery = createApi({
    reducerPath: 'statResourceQuery',
    baseQuery,
    tagTypes: ['StatResources'],
    endpoints: (builder) => ({
        getStatResources: builder.query<any, void>({
            query: () => '/stat_resources',
            providesTags: ['StatResources'],
        }),
    }),
});

export const {
    useGetStatResourcesQuery
} = statResourceQuery;
