import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@core/services/baseQuery.ts";

// API de test minimal pour isoler le problème CORS
export const testQuery = createApi({
    reducerPath: 'testQuery',
    baseQuery: baseQuery,
    endpoints: (builder) => ({
        getTest: builder.query({
            query: () => ({
                url: '/ping',
                headers: {
                    skipApplicationToken: 'true',
                    skipAuthorizationToken: 'true',
                },
            })
        }),
    }),
});

export const {useGetTestQuery} = testQuery;