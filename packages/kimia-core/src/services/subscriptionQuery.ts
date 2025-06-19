import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';
import { 
  Subscription, 
  SubscriptionPlan, 
  SubscribeDto, 
  ChangeSubscriptionDto, 
  CancelSubscriptionDto 
} from '@core/types/subscription';

export const subscriptionQuery = createApi({
  reducerPath: 'subscriptionQuery',
  baseQuery: baseQuery,
  tagTypes: ['Subscription', 'SubscriptionPlan'],
  endpoints: (builder) => ({
    // Plans d'abonnement
    getSubscriptionPlans: builder.query<SubscriptionPlan[], void>({
      query: () => 'subscription-plans',
      providesTags: ['SubscriptionPlan'],
    }),
    
    getSubscriptionPlan: builder.query<SubscriptionPlan, string>({
      query: (id) => `subscription-plans/${id}`,
      providesTags: (result, error, id) => [{ type: 'SubscriptionPlan', id }],
    }),
    
    // Abonnements
    getSubscriptions: builder.query<Subscription[], void>({
      query: () => 'subscriptions',
      providesTags: ['Subscription'],
    }),
    
    getSubscription: builder.query<Subscription, string>({
      query: (id) => `subscriptions/${id}`,
      providesTags: (result, error, id) => [{ type: 'Subscription', id }],
    }),
    
    getCurrentSubscription: builder.query<Subscription, void>({
      query: () => 'subscriptions/current',
      providesTags: ['Subscription'],
    }),
    
    // Actions d'abonnement
    subscribe: builder.mutation<Subscription, SubscribeDto>({
      query: (data) => ({
        url: 'subscriptions/subscribe',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Subscription'],
    }),
    
    changeSubscription: builder.mutation<Subscription, ChangeSubscriptionDto>({
      query: (data) => ({
        url: 'subscriptions/change',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Subscription'],
    }),
    
    cancelSubscription: builder.mutation<Subscription, CancelSubscriptionDto>({
      query: (data) => ({
        url: 'subscriptions/cancel',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Subscription'],
    }),
    
    // Paiements
    processPayment: builder.mutation<any, { subscriptionId: string; method: string }>({
      query: (data) => ({
        url: 'subscriptions/process-payment',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Subscription'],
    }),
    
    verifyPayment: builder.mutation<any, { reference: string }>({
      query: (data) => ({
        url: 'subscriptions/verify-payment',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Subscription'],
    }),
  }),
});

export const {
  useGetSubscriptionPlansQuery,
  useGetSubscriptionPlanQuery,
  useGetSubscriptionsQuery,
  useGetSubscriptionQuery,
  useGetCurrentSubscriptionQuery,
  useSubscribeMutation,
  useChangeSubscriptionMutation,
  useCancelSubscriptionMutation,
  useProcessPaymentMutation,
  useVerifyPaymentMutation,
} = subscriptionQuery;