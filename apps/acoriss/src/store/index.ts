import rootReducer from './rootReducer';
import { configureStore } from '@reduxjs/toolkit';
import { persistReducer, PersistConfig } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { PERSIST_STORE_NAME } from "@/config/constants";
import { userQuery } from "@/services/userQuery.ts";
import { projectQuery } from "@/services/projectQuery.ts";
import { costQuery } from "@/services/costQuery.ts";
import { taskQuery } from "@/services/taskQuery.ts";
import { otpQuery } from "@/services/otpQuery.ts";
import { profileQuery } from "@/services/profileQuery.ts";
import { materialQuery } from "@/services/materialQuery.ts";
import { quotationQuery } from "@/services/quotationQuery.ts";
import { organizationQuery } from "@/services/organizationQuery.ts";
import { orderQuery } from "@/services/orderQuery.ts";
import { ratesQuery } from "@/services/ratesQuery.ts";
import { categoriesQuery } from "@/services/categoriesQuery.ts";
import { departmentQuery } from "@/services/departmentsQuery.ts";
import { currenciesQuery } from "@/services/currenciesQuery.ts";
import { barcodeScannerMiddleware } from "react-usb-barcode-scanner";
import { articlesQuery } from "@/services/articlesQuery.ts";
import { cardQuery } from "@/services/cardQuery.ts";
import { boxesQuery } from "@/services/boxesQuery.ts";
import { boxOperationsQuery } from "@/services/boxOperationsQuery.ts";
import { membersQuery } from '@/services/membersQuery';
import { clientsQuery } from '@/services/clientsQuery';
import { invitationsQuery } from '@/services/invitationsQuery';
import {invoicesQuery} from "@/services/invoicesQuery.ts";

const middlewares: any[] = [
    userQuery.middleware,
    projectQuery.middleware,
    costQuery.middleware,
    taskQuery.middleware,
    otpQuery.middleware,
    profileQuery.middleware,
    materialQuery.middleware,
    quotationQuery.middleware,
    organizationQuery.middleware,
    orderQuery.middleware,
    currenciesQuery.middleware,
    articlesQuery.middleware,
    departmentQuery.middleware,
    orderQuery.middleware,
    barcodeScannerMiddleware,
    categoriesQuery.middleware,
    ratesQuery.middleware,
    cardQuery.middleware,
    boxesQuery.middleware,
    boxOperationsQuery.middleware,
    membersQuery.middleware,
    clientsQuery.middleware,
    invitationsQuery.middleware,
    invoicesQuery.middleware,
];

const persistConfig: PersistConfig<any> = {
    key: PERSIST_STORE_NAME,
    keyPrefix: '',
    storage,
    whitelist: ['project', 'organization'],
};

const store = configureStore({
    reducer: persistReducer(persistConfig, rootReducer({
        [userQuery.reducerPath]: userQuery.reducer,
        [projectQuery.reducerPath]: projectQuery.reducer,
        [costQuery.reducerPath]: costQuery.reducer,
        [taskQuery.reducerPath]: taskQuery.reducer,
        [otpQuery.reducerPath]: otpQuery.reducer,
        [profileQuery.reducerPath]: profileQuery.reducer,
        [materialQuery.reducerPath]: materialQuery.reducer,
        [quotationQuery.reducerPath]: quotationQuery.reducer,
        [organizationQuery.reducerPath]: organizationQuery.reducer,
        [orderQuery.reducerPath]: orderQuery.reducer,
        [currenciesQuery.reducerPath]: currenciesQuery.reducer,
        [articlesQuery.reducerPath]: articlesQuery.reducer,
        [departmentQuery.reducerPath]: departmentQuery.reducer,
        [categoriesQuery.reducerPath]: categoriesQuery.reducer,
        [ratesQuery.reducerPath]: ratesQuery.reducer,
        [cardQuery.reducerPath]: cardQuery.reducer,
        [boxesQuery.reducerPath]: boxesQuery.reducer,
        [boxOperationsQuery.reducerPath]: boxOperationsQuery.reducer,
        [membersQuery.reducerPath]: membersQuery.reducer,
        [clientsQuery.reducerPath]: clientsQuery.reducer,
        [invitationsQuery.reducerPath]: invitationsQuery.reducer,
        [invoicesQuery.reducerPath]: invoicesQuery.reducer,
    })),
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            immutableCheck: false,
            serializableCheck: false,
        }).concat(middlewares),
    devTools: process.env.NODE_ENV === 'development',
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;

export default store;