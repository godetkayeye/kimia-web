import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Address, Coupon } from '@/types';
import { PaymentGateway } from '../../../../apps/kimia-manager/src/config/enums.ts';

interface DeliveryTime {
    id: string;
    title: string;
    description: string;
}

interface VerifiedResponse {
    total_tax: number;
    shipping_charge: number;
    unavailable_products: any[];
    wallet_amount: number;
    wallet_currency: number;
}

interface CheckoutState {
    billing_address: Address | null;
    shipping_address: Address | null;
    payment_gateway: PaymentGateway;
    payment_sub_gateway: string;
    delivery_time: DeliveryTime | null;
    customer_contact: string;
    customer_name: string | null;
    verified_response: VerifiedResponse | null;
    coupon: Coupon | null;
    payable_amount: number;
    use_wallet: boolean;
    note?: string;
    token?: string;
}

const initialState: CheckoutState = {
    billing_address: null,
    shipping_address: null,
    delivery_time: null,
    payment_gateway: PaymentGateway.COD,
    payment_sub_gateway: '',
    customer_contact: '',
    customer_name: '',
    verified_response: null,
    coupon: null,
    note: '',
    payable_amount: 0,
    use_wallet: false,
};

const checkoutSlice = createSlice({
    name: 'checkout',
    initialState,
    reducers: {
        setBillingAddress: (state, action: PayloadAction<Address>) => {
            state.billing_address = action.payload;
        },
        setShippingAddress: (state, action: PayloadAction<Address>) => {
            state.shipping_address = action.payload;
        },
        setDeliveryTime: (state, action: PayloadAction<DeliveryTime>) => {
            state.delivery_time = action.payload;
        },
        setPaymentGateway: (state, action: PayloadAction<PaymentGateway>) => {
            state.payment_gateway = action.payload;
        },
        setPaymentSubGateway: (state, action: PayloadAction<string>) => {
            state.payment_sub_gateway = action.payload;
        },
        setVerifiedToken: (state, action: PayloadAction<string>) => {
            state.token = action.payload;
        },
        setCustomerContact: (state, action: PayloadAction<string>) => {
            state.customer_contact = action.payload;
        },
        setCustomerName: (state, action: PayloadAction<string>) => {
            state.customer_name = action.payload;
        },
        setOrderNote: (state, action: PayloadAction<string>) => {
            state.note = action.payload;
        },
        setVerifiedResponse: (state, action: PayloadAction<VerifiedResponse | null>) => {
            state.verified_response = action.payload;
        },
        setCoupon: (state, action: PayloadAction<Coupon | null>) => {
            state.coupon = action.payload;
        },
        setUseWallet: (state, action: PayloadAction<boolean>) => {
            state.use_wallet = action.payload;
        },
        clearCheckout: (state) => {
            Object.assign(state, initialState);
        },
    },
});

export const {
    setBillingAddress,
    setShippingAddress,
    setDeliveryTime,
    setPaymentGateway,
    setPaymentSubGateway,
    setVerifiedToken,
    setCustomerContact,
    setCustomerName,
    setOrderNote,
    setVerifiedResponse,
    setCoupon,
    setUseWallet,
    clearCheckout,
} = checkoutSlice.actions;

export default checkoutSlice.reducer;
