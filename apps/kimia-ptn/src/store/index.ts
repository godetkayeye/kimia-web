import rootReducer from './rootReducer';
import { configureStore } from '@reduxjs/toolkit';
import { PersistConfig, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { PERSIST_STORE_NAME } from "@/config/constants";
import { userQuery } from "@/services/userQuery.ts";
import { documentQuery } from "@/services/documentQuery.ts";
import { officeQuery } from "@/services/officeQuery.ts";
import { presenceQuery } from "@/services/presenceQuery";
import { goalQuery } from "@/services/goalQuery.ts";
import { statResourceQuery } from "@/services/statResourceQuery.ts";
import { profileQuery } from "@/services/profileQuery.ts";
import { planningQuery } from "@/services/planningQuery.ts";
import { notificationQuery } from "@/services/notificationQuery.ts";
import {reportQuery} from "@/services/reportQuery.ts";

const middlewares: any[] = [
    userQuery.middleware,
    documentQuery.middleware,
    officeQuery.middleware,
    statResourceQuery.middleware,
    presenceQuery.middleware,
    goalQuery.middleware,
    profileQuery.middleware,
    planningQuery.middleware,
    notificationQuery.middleware,
    reportQuery.middleware,
];

const persistConfig: PersistConfig<any> = {
    key: PERSIST_STORE_NAME,
    keyPrefix: '',
    storage,
    whitelist: ['project'],
};

const store = configureStore({
    reducer: persistReducer(persistConfig, rootReducer({
        [userQuery.reducerPath]: userQuery.reducer,
        [documentQuery.reducerPath]: documentQuery.reducer,
        [officeQuery.reducerPath]: officeQuery.reducer,
        [statResourceQuery.reducerPath]: statResourceQuery.reducer,
        [profileQuery.reducerPath]: profileQuery.reducer,
        [presenceQuery.reducerPath]: presenceQuery.reducer,
        [goalQuery.reducerPath]: goalQuery.reducer,
        [planningQuery.reducerPath]: planningQuery.reducer,
        [notificationQuery.reducerPath]: notificationQuery.reducer,
        [reportQuery.reducerPath]: reportQuery.reducer,
    })),
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            immutableCheck: false,
            serializableCheck: false,
        }).concat(middlewares),
    devTools: process.env.NODE_ENV === 'development',
});

export type RootState = ReturnType<typeof store.getState>

export default store;