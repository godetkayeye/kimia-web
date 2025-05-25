import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '@core/types/user.ts';

interface UserState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  lastUpdated: number | null;
}

const initialState: UserState = {
  user: null,
  isLoading: true,
  isAuthenticated: false,
  lastUpdated: null,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
      state.isLoading = false;
      state.lastUpdated = Date.now();
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.lastUpdated = Date.now();
    },
    updateUserField: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        state.lastUpdated = Date.now();
      }
    },
  },
});

export const { setUser, setLoading, clearUser, updateUserField } = userSlice.actions;

export default userSlice.reducer;