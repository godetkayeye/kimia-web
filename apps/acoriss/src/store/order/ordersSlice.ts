import {Order} from "@/types";
import {createSlice, PayloadAction} from "@reduxjs/toolkit";

interface State {
    orders: Order[];
    selected?: Order;
}

const initialState: State = {
    orders: [],
    selected: undefined,
};

const ordersSlice = createSlice({
    name: '/orders',
    initialState,
    reducers: {
        setOrders: (state, {payload}: { payload: Order[] }) => {
            state.orders = payload;
            if (payload.length) {
                state.selected = payload[0];
            }
        },
        selectOrder: (state, {payload}: PayloadAction<number>) => {
            const order = state.orders.find(order => order.id === payload);
            state.selected = order ? order : undefined;
        },
        createOrder: (state, {payload}: PayloadAction<Order>) => {
            state.orders.push(payload);
            state.selected = payload; // Optionnel : sélectionner la nouvelle commande
        },
        removeOrder: (state, action: PayloadAction<number>) => {
            state.orders = state.orders.filter(order => order.id !== action.payload);
            if (state.selected?.id === action.payload) {
                state.selected = state.orders[0] || undefined; // Sélectionne la première commande si la sélection actuelle est supprimée
            }
        },
        resetOrders: (state) => {
            state.orders = [];
            state.selected = undefined;
        },
    },
});

export const {selectOrder, setOrders, createOrder, removeOrder, resetOrders} = ordersSlice.actions;
export default ordersSlice.reducer;