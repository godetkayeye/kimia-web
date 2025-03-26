import { createSlice } from '@reduxjs/toolkit'

export const sessionSlice = createSlice({
    name: 'project/session',
    initialState: {
        token: '',
        projectSignedIn: false,
    },
    reducers: {
        onProjectSignInSuccess: (state, action) => {
            state.projectSignedIn = true
            state.token = action.payload
        },
        onProjectSignOutSuccess: (state) => {
            state.projectSignedIn = false
            state.token = ''
        },
        setToken: (state, action) => {
            state.token = action.payload
        },
    },
})

export const { onProjectSignInSuccess, onProjectSignOutSuccess, setToken } = sessionSlice.actions

export default sessionSlice.reducer
