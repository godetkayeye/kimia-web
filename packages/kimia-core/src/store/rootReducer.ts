import { combineReducers } from '@reduxjs/toolkit';
import userReducer from './user/userSlice';

const createRootReducer = (additionalReducers = {}) => {
  return combineReducers({
    user: userReducer,
    ...additionalReducers,
  });
};

export type RootState = ReturnType<ReturnType<typeof createRootReducer>>;
export default createRootReducer;