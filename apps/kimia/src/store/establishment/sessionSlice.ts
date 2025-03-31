import {createSlice} from '@reduxjs/toolkit'

let initialState = {
  token: '',
  signedIn: false,
};

export const sessionSlice = createSlice({
  name: 'establishment/session',
  initialState,
  reducers: {
    onEstablishmentSignInSuccess: (state, action) => {
      state.signedIn = true
      state.token = action.payload.token
    },
    onEstablishmentSignOutSuccess: (state) => initialState,
    setToken: (state, action) => {
      state.token = action.payload
    },
  },
})

export const {onEstablishmentSignInSuccess, onEstablishmentSignOutSuccess, setToken} = sessionSlice.actions

export default sessionSlice.reducer
