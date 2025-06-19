import rootReducer from '@/store/rootReducer';
import { configureStore } from '@reduxjs/toolkit';
import { PersistConfig, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { PERSIST_STORE_NAME } from "@core/config/constants";

// Import des services du core
import { userQuery as coreUserQuery } from "@core/services/userQuery";
import { projectQuery } from "@core/services/projectQuery";
import { costQuery } from "@core/services/costQuery";
import { taskQuery } from "@core/services/taskQuery";
import { otpQuery } from "@core/services/otpQuery";
import { profileQuery as coreProfileQuery } from "@core/services/profileQuery";
import { materialQuery } from "@core/services/materialQuery";
import { quotationQuery } from "@core/services/quotationQuery";
import { organizationQuery } from "@core/services/organizationQuery";
import { orderQuery } from "@core/services/orderQuery";
import { currencyQuery } from "@core/services/currencyQuery";
import { articleQuery } from "@core/services/articleQuery";
import { departmentQuery } from "@core/services/departmentQuery";
import { articleCategoryQuery } from "@core/services/articleCategoryQuery";
import { rateQuery } from "@core/services/rateQuery";
import { cardQuery } from "@core/services/cardQuery";
import { boxQuery } from "@core/services/boxQuery";
import { boxOperationQuery } from "@core/services/boxOperationQuery";
import { memberQuery } from "@core/services/memberQuery";
import { clientQuery } from "@core/services/clientQuery";
import { invitationQuery } from "@core/services/invitationQuery";
import { invoiceQuery } from "@core/services/invoiceQuery";
import { departmentActionQuery } from "@core/services/departmentActionQuery";
import { documentQuery } from "@core/services/documentQuery";
import { documentTypeQuery } from "@core/services/documentTypeQuery";
import {testQuery} from "@core/services/testQuery";
import { planningQuery } from "@core/services/planningQuery";
import { inGeneratorQuery } from "@core/services/inGeneratorQuery";

// Import des services locaux
import { presenceQuery } from "@/services/presenceQuery";
import { goalQuery } from "@/services/goalQuery";
import { statResourceQuery } from "@/services/statResourceQuery";
import { notificationQuery } from "@/services/notificationQuery";
import { reportQuery } from "@/services/reportQuery";
import {articleDepartmentQuery} from "@core/services/articleDepartmentQuery";
import {nfcQuery} from "@core/services/nfcQuery";
import { cardTypeQuery } from '@core/services/cardTypeQuery'
import { cardDesignQuery } from '@core/services/cardDesignQuery'
import {barcodeScannerMiddleware} from "./middleware/barcodeScanner";
import { zoneQuery } from '@core/services/zoneQuery'
import { departmentTypeQuery } from '@core/services/departmentTypeQuery'
import { addressQuery } from '@core/services/addressQuery'

// Combinaison des middlewares du core et locaux
const middlewares: any[] = [
    // Middlewares du core
    coreUserQuery.middleware,
    projectQuery.middleware,
    costQuery.middleware,
    taskQuery.middleware,
    otpQuery.middleware,
    coreProfileQuery.middleware,
    materialQuery.middleware,
    quotationQuery.middleware,
    organizationQuery.middleware,
    orderQuery.middleware,
    currencyQuery.middleware,
    articleQuery.middleware,
    departmentQuery.middleware,
    departmentTypeQuery.middleware,
    departmentActionQuery.middleware,
    articleCategoryQuery.middleware,
    articleDepartmentQuery.middleware,
    rateQuery.middleware,
    cardQuery.middleware,
    boxQuery.middleware,
    boxOperationQuery.middleware,
    memberQuery.middleware,
    clientQuery.middleware,
    invitationQuery.middleware,
    invoiceQuery.middleware,
    documentQuery.middleware,
    documentTypeQuery.middleware,
    testQuery.middleware,
    nfcQuery.middleware,
    cardTypeQuery.middleware,
    cardDesignQuery.middleware,
    zoneQuery.middleware,
    addressQuery.middleware,
    planningQuery.middleware,
    inGeneratorQuery.middleware,

    // Middlewares locaux
    statResourceQuery.middleware,
    presenceQuery.middleware,
    goalQuery.middleware,
    notificationQuery.middleware,
    reportQuery.middleware,

    barcodeScannerMiddleware
];

const persistConfig: PersistConfig<any> = {
    key: PERSIST_STORE_NAME,
    keyPrefix: '',
    storage,
    whitelist: ['project', 'organization'],
};

// Combinaison des reducer s du core et locaux
const reducers = {
    // Reducers du core
    [coreUserQuery.reducerPath]: coreUserQuery.reducer,
    [projectQuery.reducerPath]: projectQuery.reducer,
    [costQuery.reducerPath]: costQuery.reducer,
    [taskQuery.reducerPath]: taskQuery.reducer,
    [otpQuery.reducerPath]: otpQuery.reducer,
    [coreProfileQuery.reducerPath]: coreProfileQuery.reducer,
    [materialQuery.reducerPath]: materialQuery.reducer,
    [quotationQuery.reducerPath]: quotationQuery.reducer,
    [organizationQuery.reducerPath]: organizationQuery.reducer,
    [orderQuery.reducerPath]: orderQuery.reducer,
    [currencyQuery.reducerPath]: currencyQuery.reducer,
    [articleQuery.reducerPath]: articleQuery.reducer,
    [departmentQuery.reducerPath]: departmentQuery.reducer,
    [departmentTypeQuery.reducerPath]: departmentTypeQuery.reducer,
    [departmentActionQuery.reducerPath]: departmentActionQuery.reducer,
    [articleCategoryQuery.reducerPath]: articleCategoryQuery.reducer,
    [articleDepartmentQuery.reducerPath]: articleDepartmentQuery.reducer,
    [rateQuery.reducerPath]: rateQuery.reducer,
    [cardQuery.reducerPath]: cardQuery.reducer,
    [boxQuery.reducerPath]: boxQuery.reducer,
    [boxOperationQuery.reducerPath]: boxOperationQuery.reducer,
    [memberQuery.reducerPath]: memberQuery.reducer,
    [clientQuery.reducerPath]: clientQuery.reducer,
    [invitationQuery.reducerPath]: invitationQuery.reducer,
    [invoiceQuery.reducerPath]: invoiceQuery.reducer,
    [documentQuery.reducerPath]: documentQuery.reducer,
    [documentTypeQuery.reducerPath]: documentTypeQuery.reducer,
    [testQuery.reducerPath]: testQuery.reducer,
    [nfcQuery.reducerPath]: nfcQuery.reducer,
    [cardTypeQuery.reducerPath]: cardTypeQuery.reducer,
    [cardDesignQuery.reducerPath]: cardDesignQuery.reducer,
    [zoneQuery.reducerPath]: zoneQuery.reducer,
    [addressQuery.reducerPath]: addressQuery.reducer,
    [planningQuery.reducerPath]: planningQuery.reducer,
    [inGeneratorQuery.reducerPath]: inGeneratorQuery.reducer,

    // Reducers locaux
    [statResourceQuery.reducerPath]: statResourceQuery.reducer,
    [presenceQuery.reducerPath]: presenceQuery.reducer,
    [goalQuery.reducerPath]: goalQuery.reducer,
    [notificationQuery.reducerPath]: notificationQuery.reducer,
    [reportQuery.reducerPath]: reportQuery.reducer,
};

export const store = configureStore({
    reducer: persistReducer(persistConfig, rootReducer(reducers)),
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            immutableCheck: false,
            serializableCheck: false,
        }).concat(middlewares),
    devTools: process.env.NODE_ENV === 'development',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;