import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from "@core/services/baseQuery";

export type SyntaxItem = {
  key: string;
  params?: string;
  description: string;
}

export type SyntaxItems = {
  constants: Record<string, string>;
  functions: Record<string, string>;
  dateFormats: Record<string, string>;
  barcodeTypes: string[];
  examples: Record<string, string>;
}

export const inGeneratorQuery = createApi({
  reducerPath: 'inGeneratorQuery',
  baseQuery,
  tagTypes: ['SyntaxItems'],
  endpoints: (builder) => ({
    getSyntaxItems: builder.query<SyntaxItems, void>({
      query: () => '/in-generator',
      providesTags: ['SyntaxItems'],
      transformResponse: (response: SyntaxItems) => response,
      transformErrorResponse: (error, meta, arg) => {
        console.error('Failed to fetch syntax items:', error);
        return {
          constants: {},
          functions: {},
          dateFormats: {},
          barcodeTypes: [],
          examples: {}
        };
      }
    }),
  }),
});

export const { useGetSyntaxItemsQuery } = inGeneratorQuery;