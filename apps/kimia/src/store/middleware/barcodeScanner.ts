import {BARCODE_SCANNED, BARCODE_SCANNING} from 'react-usb-barcode-scanner';
import { addItemByScan } from '../quick-cart/cartSlice';

export const barcodeScannerMiddleware = (store: any) => (next: any) => (action: any) => {

    if(action.type === BARCODE_SCANNED){
        const shortcode = action.payload.data;
        const state = store.getState();
        const articles = state.articlesQuery.queries['getArticles(undefined)']?.data;

        console.log(shortcode)
        store.dispatch(addItemByScan({articles, shortcode}))
    }
    if(action.type === BARCODE_SCANNING){
        console.log('Scanning')
    }
    return next(action);
};
