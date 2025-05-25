import { combineReducers } from '@reduxjs/toolkit';
import userReducer from "@/store/user/userSlice";
import cartReducer from "@/store/quick-cart/cart.reducer";
import selections from "@/store/selections";

const rootReducer = (asyncReducers: any) => {
    return combineReducers({
        user: userReducer,
        cart: cartReducer,
        selections,
        ...asyncReducers,
    });
};

export default rootReducer;
