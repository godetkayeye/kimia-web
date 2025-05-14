import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from "@core/services/baseQuery";
import { Invoice, CreateInvoiceDto, UpdateInvoiceDto, InvoiceFilters, InvoiceStats } from "@/types/invoice";

export const invoiceQuery = createApi({
    reducerPath: 'invoicesQuery',
    baseQuery,
    tagTypes: ['Invoices', 'Invoice', 'InvoiceStats'],
    endpoints: (builder) => ({
        getInvoices: builder.query<Invoice[], { filters?: InvoiceFilters }>({
            query: ({ filters }) => {
                const defaultFilters = {};
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/invoices?${queryParams}`;
            },
            providesTags: ['Invoices'],
        }),

        getInvoice: builder.query<Invoice, string>({
            query: (id) => `/invoices/${id}`,
            providesTags: (result, error, id) => [{ type: 'Invoice', id }],
        }),

        createInvoice: builder.mutation<Invoice, CreateInvoiceDto>({
            query: (data) => ({
                url: '/invoices',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Invoices', 'InvoiceStats'],
        }),

        updateInvoice: builder.mutation<Invoice, { id: string; data: UpdateInvoiceDto }>({
            query: ({ id, data }) => ({
                url: `/invoices/${id}`,
                method: 'PATCH',
                headers: { 'Content-Type': 'application/merge-patch+json' },
                body: JSON.stringify(data),
            }),
            invalidatesTags: (result, error, { id }) => [
                'Invoices',
                { type: 'Invoice', id },
                'InvoiceStats'
            ],
        }),

        deleteInvoice: builder.mutation<void, string>({
            query: (id) => ({
                url: `/invoices/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Invoices', 'InvoiceStats'],
        }),

        getInvoiceStats: builder.query<InvoiceStats, void>({
            query: () => '/invoices/statistics',
            providesTags: ['InvoiceStats'],
        }),

        downloadInvoice: builder.query<Blob, string>({
            query: (id) => ({
                url: `/invoices/${id}/download`,
                responseHandler: response => response.blob(),
            }),
        }),

        sendInvoice: builder.mutation<void, { id: string; email: string }>({
            query: ({ id, email }) => ({
                url: `/invoices/${id}/send`,
                method: 'POST',
                body: { email },
            }),
        }),

        markAsPaid: builder.mutation<Invoice, { id: string; paymentData?: { method: string; reference?: string } }>({
            query: ({ id, paymentData }) => ({
                url: `/invoices/${id}/paid`,
                method: 'POST',
                body: paymentData,
            }),
            invalidatesTags: (result, error, { id }) => [
                'Invoices',
                { type: 'Invoice', id },
                'InvoiceStats'
            ],
        }),

        cancelInvoice: builder.mutation<Invoice, { id: string; reason?: string }>({
            query: ({ id, reason }) => ({
                url: `/invoices/${id}/cancel`,
                method: 'POST',
                body: reason ? { reason } : undefined,
            }),
            invalidatesTags: (result, error, { id }) => [
                'Invoices',
                { type: 'Invoice', id },
                'InvoiceStats'
            ],
        }),
    }),
});

export const {
    useGetInvoicesQuery,
    useGetInvoiceQuery,
    useCreateInvoiceMutation,
    useUpdateInvoiceMutation,
    useDeleteInvoiceMutation,
    useGetInvoiceStatsQuery,
    useDownloadInvoiceQuery,
    useSendInvoiceMutation,
    useMarkAsPaidMutation,
    useCancelInvoiceMutation,
} = invoiceQuery;