import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';

export interface TrashEntity {
  id: string;
  entityType: string;
  entityId: string;
  label: string;
  deletedAt: string;
  deletedBy: string | null;
  data: Record<string, any>;
}

export interface RestoreEntityDto {
  comment?: string;
}

export const trashQuery = createApi({
  reducerPath: 'trashQuery',
  baseQuery,
  tagTypes: ['Trash'],
  endpoints: (builder) => ({
    // Récupérer les éléments dans la corbeille pour un type d'entité
    getTrashItems: builder.query<TrashEntity[], string>({
      query: (entityType) => `/trash/${entityType}`,
      providesTags: ['Trash'],
    }),

    // Récupérer un élément spécifique dans la corbeille
    getTrashItem: builder.query<TrashEntity, { entityType: string; id: string }>({
      query: ({ entityType, id }) => `/trash/${entityType}/${id}`,
      providesTags: ['Trash'],
    }),

    // Restaurer un élément de la corbeille
    restoreTrashItem: builder.mutation<void, { entityType: string; id: string; data: RestoreEntityDto }>({
      query: ({ entityType, id, data }) => ({
        url: `/trash/${entityType}/${id}/restore`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Trash'],
    }),

    // Supprimer définitivement un élément de la corbeille
    purgeTrashItem: builder.mutation<void, { entityType: string; id: string }>({
      query: ({ entityType, id }) => ({
        url: `/trash/${entityType}/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Trash'],
    }),

    // Vider la corbeille pour un type d'entité
    emptyTrash: builder.mutation<void, string>({
      query: (entityType) => ({
        url: `/trash/${entityType}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Trash'],
    }),
  }),
});

export const {
  useGetTrashItemsQuery,
  useGetTrashItemQuery,
  useRestoreTrashItemMutation,
  usePurgeTrashItemMutation,
  useEmptyTrashMutation,
} = trashQuery;