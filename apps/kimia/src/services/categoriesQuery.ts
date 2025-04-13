import {createApi} from "@reduxjs/toolkit/query/react";
import {baseQuery} from './baseQuery';
import {Category} from "@/types";
import {setCategories} from "@/store/categories.ts";

export const categoriesQuery = createApi({
    reducerPath: 'categoriesQuery',
    baseQuery,
    tagTypes: ['Categories'],
    endpoints: (builder) => ({
        getCategories: builder.query({
            query: () => '/categories',
            providesTags: ['Categories'],
            async onQueryStarted(arg, {dispatch, queryFulfilled}) {
                try {
                    const {data} = await queryFulfilled;
                    const cats = (data as Category[])
                    dispatch(setCategories(cats));
                } catch (error) {
                    console.error(error);
                }
            },
        }),
    }),
})

export const {
    useGetCategoriesQuery
} = categoriesQuery
