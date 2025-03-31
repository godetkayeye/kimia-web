import { combineReducers } from 'redux'
import auth from './auth'
import establishment from './establishment'
import currenciesReducer from "./currencies"
import departmentsReducer from "./departments"
import { barcodeScannerReducer } from "react-usb-barcode-scanner";
import cartReducer from "./quick-cart";

const rootReducer = (asyncReducers: any) => (state: any, action: any) => {
  const combinedReducer = combineReducers({
    auth,
    establishment,
    ...asyncReducers,
    currenciesReducer,
    departmentsReducer,
    barcodeScanner: barcodeScannerReducer,
    cartReducer,
  })
  return combinedReducer(state, action)
}

export default rootReducer
