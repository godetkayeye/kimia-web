import rootReducer from './rootReducer.ts';
import { configureStore } from '@reduxjs/toolkit';
import { persistReducer, PersistConfig } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { PERSIST_STORE_NAME } from "@core/config/constants";
import { userQuery } from "@core/services/userQuery";
import { projectQuery } from "@core/services/projectQuery";
import { costQuery } from "@core/services/costQuery";
import { taskQuery } from "@core/services/taskQuery";
import { otpQuery } from "@core/services/otpQuery";
import { profileQuery } from "@core/services/profileQuery";
import { materialQuery } from "@core/services/materialQuery";
import { quotationQuery } from "@core/services/quotationQuery";
import { organizationQuery } from "@core/services/organizationQuery";
import { orderQuery } from "@core/services/orderQuery";
import { rateQuery } from "@core/services/rateQuery";
import { categoryQuery } from "@core/services/categoryQuery";
import { departmentQuery } from "@core/services/departmentQuery";
import { currencyQuery } from "@core/services/currencyQuery";
import { articleQuery } from "@core/services/articleQuery";
import { cardQuery } from "@core/services/cardQuery";
import { boxQuery } from "@core/services/boxQuery";
import { boxOperationQuery } from "@core/services/boxOperationQuery";
import { memberQuery } from '@core/services/memberQuery';
import { clientQuery } from '@core/services/clientQuery';
import { invitationQuery } from '@core/services/invitationQuery';
import { invoiceQuery } from "@core/services/invoiceQuery";
import { departmentActionQuery } from '@core/services/departmentActionQuery';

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
    currencyQuery.middleware,
    articleQuery.middleware,
    departmentQuery.middleware,
    orderQuery.middleware,
    categoryQuery.middleware,
    rateQuery.middleware,
    cardQuery.middleware,
    boxQuery.middleware,
    boxOperationQuery.middleware,
    memberQuery.middleware,
    clientQuery.middleware,
    invitationQuery.middleware,
    invoiceQuery.middleware,
    departmentActionQuery.middleware,
];

const persistConfig: PersistConfig<any> = {
    key: PERSIST_STORE_NAME,
    storage,
    whitelist: ['project', 'organization'],
};

// Créer d'abord l'objet des reducers
const reducers = {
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
    [currencyQuery.reducerPath]: currencyQuery.reducer,
    [articleQuery.reducerPath]: articleQuery.reducer,
    [departmentQuery.reducerPath]: departmentQuery.reducer,
    [categoryQuery.reducerPath]: categoryQuery.reducer,
    [rateQuery.reducerPath]: rateQuery.reducer,
    [cardQuery.reducerPath]: cardQuery.reducer,
    [boxQuery.reducerPath]: boxQuery.reducer,
    [boxOperationQuery.reducerPath]: boxOperationQuery.reducer,
    [memberQuery.reducerPath]: memberQuery.reducer,
    [clientQuery.reducerPath]: clientQuery.reducer,
    [invitationQuery.reducerPath]: invitationQuery.reducer,
    [invoiceQuery.reducerPath]: invoiceQuery.reducer,
    [departmentActionQuery.reducerPath]: departmentActionQuery.reducer,
};

const store = configureStore({
    reducer: persistReducer(persistConfig, rootReducer(reducers)),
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