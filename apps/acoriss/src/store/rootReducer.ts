import {combineReducers} from 'redux'
import base from './base'
import project from "./project";
import cartReducer from "./quick-cart";
import currencies from "@/store/currencies.ts";
import departments from "@/store/departments.ts";
import categories from "@/store/categories.ts";
import rates from "@/store/rates.ts";
import invoices from "@/store/invoices.ts";
import ordersSlice from "@/store/order/ordersSlice.ts";
import {barcodeScannerReducer} from "react-usb-barcode-scanner"

const rootReducer = (asyncReducers: any) => (state: any, action: any) => {
    const combinedReducer = combineReducers({
        base,
        project,
        currencies,
        departments,
        cartReducer,
        ordersSlice,
        categories,
        rates,
        invoices,
        barcodeScanner: barcodeScannerReducer,
        ...asyncReducers,
    })
    return combinedReducer(state, action)
}

export default rootReducer
