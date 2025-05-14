import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@core/services/baseQuery.ts";

export const otpQuery = createApi({
    reducerPath: 'otpQuery',
    baseQuery,
    endpoints: (builder) => ({
        confirmOTP: builder.mutation({
            query: (data) => ({
                url: '/otp/confirmation',
                method: 'POST',
                body: data,
            }),
        })
    }),
});

export const {
    useConfirmOTPMutation
} = otpQuery;