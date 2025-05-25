import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@core/services/baseQuery";

export const notificationQuery = createApi({
    reducerPath: 'notificationQuery',
    baseQuery,
    tagTypes: ['Notifications'],
    endpoints: (builder) => ({
        getNotifications: builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {'order[createdAt]': 'desc'}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/notifications?${queryParams}`
            },
            providesTags: ['Notifications'],
        }),
    }),
});

export const {
    useGetNotificationsQuery
} = notificationQuery;
