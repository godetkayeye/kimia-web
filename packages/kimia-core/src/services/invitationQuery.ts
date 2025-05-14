import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from "@core/services/baseQuery";
import { MemberInvitation } from '@core/types/member';

export const invitationQuery = createApi({
    reducerPath: 'invitationsQuery',
    baseQuery,
    tagTypes: ['Invitations', 'Invitation'],
    endpoints: (builder) => ({
        // Récupérer toutes les invitations
        getInvitations: builder.query<MemberInvitation[], { filters?: Record<string, any> }>({
            query: ({ filters }) => {
                const defaultFilters = {};
                const queryParams = buildQueryParams(defaultFilters, filters);
                return {
                    url: '/member_invitations',
                    params: queryParams
                };
            },
            providesTags: ['Invitations']
        }),

        // Récupérer une invitation spécifique
        getInvitation: builder.query<MemberInvitation, string>({
            query: (id) => `/member_invitations/${id}`,
            providesTags: (result, error, id) => [{ type: 'Invitation', id }]
        }),

        // Créer une nouvelle invitation
        createInvitation: builder.mutation<MemberInvitation, Partial<MemberInvitation>>({
            query: (data) => ({
                url: '/member_invitations',
                method: 'POST',
                body: data
            }),
            invalidatesTags: ['Invitations']
        }),

        // Renvoyer une invitation
        resendInvitation: builder.mutation<void, string>({
            query: (id) => ({
                url: `/member_invitations/${id}/resend`,
                method: 'POST'
            }),
            invalidatesTags: (result, error, id) => [
                'Invitations',
                { type: 'Invitation', id }
            ]
        }),

        // Supprimer une invitation
        deleteInvitation: builder.mutation<void, string>({
            query: (id) => ({
                url: `/member_invitations/${id}`,
                method: 'DELETE'
            }),
            invalidatesTags: ['Invitations']
        }),

        // Accepter une invitation
        acceptInvitation: builder.mutation<void, string>({
            query: (id) => ({
                url: `/member_invitations/${id}/accept`,
                method: 'PATCH'
            }),
            invalidatesTags: ['Invitations']
        }),

        // Décliner une invitation
        declineInvitation: builder.mutation<void, string>({
            query: (id) => ({
                url: `/member_invitations/${id}/decline`,
                method: 'PATCH'
            }),
            invalidatesTags: ['Invitations']
        }),

        // Récupérer les invitations de l'utilisateur courant
        getCurrentUserInvitations: builder.query<MemberInvitation[], void>({
            query: () => '/users/invitations',
            providesTags: ['Invitations']
        })
    })
});

export const {
    useGetInvitationsQuery,
    useGetInvitationQuery,
    useCreateInvitationMutation,
    useResendInvitationMutation,
    useDeleteInvitationMutation,
    useAcceptInvitationMutation,
    useDeclineInvitationMutation,
    useGetCurrentUserInvitationsQuery
} = invitationQuery;