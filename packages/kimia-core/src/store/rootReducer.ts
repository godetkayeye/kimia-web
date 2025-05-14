import { combineReducers } from '@reduxjs/toolkit';
import base from './base';
import userReducer from "@core/store/user/userSlice.ts";

const rootReducer = (asyncReducers: any) => {
    return combineReducers({
        base,
        user: userReducer,
        ...asyncReducers,
    });
};

export default rootReducer;
