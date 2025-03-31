import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@/services/baseQuery";

export const departmentQuery = createApi({
    reducerPath: 'departmentQuery',
    baseQuery,
    tagTypes: ['Departments'],
    endpoints: (builder) => ({
        getDepartments: builder.query({
            query: () => '/departments',
            providesTags: ['Departments']
        }),
    }),
});

export const {
    useGetDepartmentsQuery,
} = departmentQuery;
