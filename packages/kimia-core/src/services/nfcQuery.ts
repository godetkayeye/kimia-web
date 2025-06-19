import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Types pour les requêtes
interface WriteCardRequest {
  readerName: string;
  blockNumber: number;
  data: string;
  customKey?: string;
}

interface WriteMultiBlockRequest {
  readerName: string;
  startBlock: number;
  data: string;
  customKey?: string;
}

interface ReadMultiBlockRequest {
  readerName: string;
  startBlock?: number;
  numBlocks?: number;
  customKey?: string;
}

interface ReadCardRequest {
  readerName: string;
  fastMode?: boolean;
  customKey?: string;
}

// Création de l'API NFC
export const nfcQuery = createApi({
  reducerPath: 'nfcQuery',
  baseQuery: fetchBaseQuery({ 
    baseUrl: process.env.NEXT_PUBLIC_NFC_API_URL || 'http://localhost:3002/api',
  }),
  tagTypes: ['NFCCard', 'NFCReaders'],
  endpoints: (builder) => ({
    // Obtenir la liste des lecteurs NFC
    getNFCReaders: builder.query<any[], void>({
      query: () => '/readers',
      providesTags: ['NFCReaders'],
    }),
    
    // Obtenir la dernière carte détectée
    getLastNFCCard: builder.query<any, void>({
      query: () => '/card',
      providesTags: ['NFCCard'],
    }),
    
    // Écrire des données sur un bloc spécifique
    writeNFCCard: builder.mutation<any, WriteCardRequest>({
      query: (data) => ({
        url: '/card/write',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['NFCCard'],
    }),
    
    // Écrire des données sur plusieurs blocs
    writeMultiBlockNFCCard: builder.mutation<any, WriteMultiBlockRequest>({
      query: (data) => ({
        url: '/card/write-multi',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['NFCCard'],
    }),
    
    // Lire des données sur plusieurs blocs
    readMultiBlockNFCCard: builder.query<any, ReadMultiBlockRequest>({
      query: (params) => ({
        url: '/card/read-multi',
        params: {
          reader_name: params.readerName,
          start_block: params.startBlock || 4,
          num_blocks: params.numBlocks || 10,
          custom_key: params.customKey,
        },
      }),
      providesTags: ['NFCCard'],
    }),

    // Lire explicitement les données de la dernière carte détectée
    readNFCCard: builder.query<any, ReadCardRequest>({
      query: (params) => ({
        url: '/card/read',
        params: {
          reader_name: params.readerName,
          fast_mode: params.fastMode !== undefined ? params.fastMode : true,
          custom_key: params.customKey,
        },
      }),
      providesTags: ['NFCCard'],
    }),

    // Reconstruire les données de la carte à partir des blocs lus
    reconstructCardData: builder.query<any, void>({
      query: () => '/card/reconstruct',
      providesTags: ['NFCCard'],
    }),

    // Diagnostiquer une carte sur un lecteur spécifique
    diagnoseCard: builder.mutation<any, string>({
      query: (readerName) => ({
        url: `/card/diagnose/${readerName}`,
        method: 'POST',
      }),
      invalidatesTags: ['NFCCard'],
    }),
  }),
});

export const {
  useGetNFCReadersQuery,
  useGetLastNFCCardQuery,
  useWriteNFCCardMutation,
  useWriteMultiBlockNFCCardMutation,
  useReadMultiBlockNFCCardQuery,
  useLazyReadMultiBlockNFCCardQuery,
  useReadNFCCardQuery,
  useLazyReadNFCCardQuery,
  useReconstructCardDataQuery,
  useLazyReconstructCardDataQuery,
  useDiagnoseCardMutation,
} = nfcQuery;