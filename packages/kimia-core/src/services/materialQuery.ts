import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@core/services/baseQuery.ts";
import {Material} from "@/types";

export const materialQuery = createApi({
    reducerPath: 'materialQuery',
    baseQuery,
    tagTypes: ['Materials', 'Material'],
    endpoints: (builder) => ({
        getMaterials: builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/materials?${queryParams}`
            },
            providesTags: ['Materials'],
        }),
        getMaterial: builder.query<Material, string>({
            query: (id) => `/materials/${id}`,
            providesTags: ['Material'],
        }),
        createMaterial: builder.mutation({
            query: (data) => ({
                url: '/materials',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Materials'],
        }),
    }),
});

export const {useGetMaterialsQuery, useGetMaterialQuery, useCreateMaterialMutation} = materialQuery;