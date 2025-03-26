import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@/services/baseQuery";
import {setDepartments} from '@/store/departments';

export const departmentQuery = createApi({
    reducerPath: 'departmentQuery',
    baseQuery,
    tagTypes: ['Departments'],
    endpoints: (builder) => ({
        getDepartments: builder.query({
            query: () => '/user/organizations/departments',
            providesTags: ['Departments'],
            async onQueryStarted(arg, {dispatch, queryFulfilled}) {
                try {
                    const {data} = await queryFulfilled
                    dispatch(setDepartments(data))
                } catch (e) {
                    console.log(e)
                }
            },
        }),
    }),
});

export const {
    useGetDepartmentsQuery,
} = departmentQuery;
