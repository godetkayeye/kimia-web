import { combineReducers } from '@reduxjs/toolkit';
import userReducer from "@/store/user/userSlice";
import cartReducer from "@/store/quick-cart/cart.reducer";
import selections from "@/store/selections";
import {barcodeScannerReducer} from "react-usb-barcode-scanner";

const rootReducer = (asyncReducers: any) => {
    return combineReducers({
        user: userReducer,
        cart: cartReducer,
        selections,
        barcodeScanner: barcodeScannerReducer,
        ...asyncReducers,
    });
};

export default rootReducer;
