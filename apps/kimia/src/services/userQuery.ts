import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@/services/baseQuery.ts";
import {ForgotPasswordSchema} from "@/validators/forgot-password.schema.ts";

export const userQuery = createApi({
    reducerPath: 'userQuery',
    baseQuery,
    tagTypes: ['UserAbout'],
    endpoints: (builder) => ({
        getUserAbout: builder.query({
            query: () => '/users/about',
            providesTags: ['UserAbout'],
        }),
        userRegistration: builder.mutation({
            query: (data) => ({
                url: '/users',
                method: 'POST',
                body: data,
            }),
            async onQueryStarted(arg, {dispatch, queryFulfilled}) {
                try {
                    const {data} = await queryFulfilled;
                    const {token} = data

                    const userInfoQuery = fetchBaseQuery({
                        baseUrl: process.env.NEXT_PUBLIC_API_ENDPOINT,
                        prepareHeaders: (headers) => {
                            headers.set('Authorization', `Bearer ${token}`);
                            return headers;
                        },
                    });

                    // @ts-ignore
                    const userInfoResponse = await userInfoQuery('/users/about', {}, {});

                } catch (error) {
                    console.error('Login failed: ', error);
                }
            },
        }),
        userUpdateProfile: builder.mutation({
            query: (data) => ({
                url: '/users/profile',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['UserAbout'],
        }),
        userForgotPassword: builder.mutation<any, ForgotPasswordSchema>({
            query: (data) => ({
                url: '/users/reset-password/request',
                method: 'POST',
                body: data,
            }),
        }),
        userResetPassword: builder.mutation({
            query: (data) => ({
                url: '/users/reset-password',
                method: 'POST',
                body: data,
            }),
        }),
        userEmailVerification: builder.mutation({
            query: (data) => ({
                url: '/users/email/verification',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['UserAbout']
        }),
        userUpdatePhone: builder.mutation({
            query: (data) => ({
                url: '/users/phone/update',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['UserAbout']
        }),
        userPhoneVerification: builder.mutation({
            query: (data) => ({
                url: '/users/phone/verification',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['UserAbout']
        }),
        getUserInvitations: builder.query({
            query: (params) => ({
                url: '/users/invitations',
                method: 'GET',
                params
            }),
        }),
    }),
});

export const {
    useGetUserAboutQuery,
    useUserRegistrationMutation,
    useUserUpdateProfileMutation,
    useUserForgotPasswordMutation,
    useUserResetPasswordMutation,
    useUserEmailVerificationMutation,
    useUserUpdatePhoneMutation,
    useUserPhoneVerificationMutation,
    useGetUserInvitationsQuery
} = userQuery;