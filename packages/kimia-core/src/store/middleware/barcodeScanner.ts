import {BrowserMultiFormatReader, IScannerControls} from '@zxing/browser';
import { addItemByScan } from '../cart.ts';

let reader: BrowserMultiFormatReader | null = null;
let activeStream: IScannerControls = null;

export const barcodeScannerMiddleware = (store: any) => (next: any) => async (action: any) => {
    if (action.type === 'START_SCANNING') {
        try {
            reader = new BrowserMultiFormatReader();
            const videoInputDevices = await BrowserMultiFormatReader.listVideoInputDevices();
            const selectedDeviceId = videoInputDevices[0]?.deviceId;
            
            const stream = await reader.decodeFromVideoDevice(
                selectedDeviceId, 
                'video-preview', 
                (result, err) => {
                    if (result) {
                        const shortcode = result.getText();
                        const state = store.getState();
                        const articles = state.articlesQuery.queries['getArticles(undefined)']?.data;
                        store.dispatch(addItemByScan({articles, shortcode}));
                    }
                    if (err) {
                        console.error('Scanning error:', err);
                    }
                }
            );
            
            activeStream = stream;
        } catch (error) {
            console.error('Failed to start scanner:', error);
        }
    }
    
    if (action.type === 'STOP_SCANNING') {
        try {
            if (activeStream) {
                activeStream.stop(); // Utilise la méthode stop() de IScannerControls
                activeStream = null;
            }
            
            if (reader) {
                reader = null;
            }
            
            const videoElement = document.getElementById('video-preview') as HTMLVideoElement;
            if (videoElement) {
                videoElement.srcObject = null;
            }
        } catch (error) {
            console.error('Failed to stop scanner:', error);
        }
    }
    
    return next(action);
};