import { createSlice } from '@reduxjs/toolkit'

export const initialState = {
    id: '',
    name: '',
    authorizations: []
}

export const projectSlice = createSlice({
    name: 'project/data',
    initialState,
    reducers: {
        setProject: (_, action) => action.payload,
        setAuthorizations: (state, action) => state.authorizations = action.payload,
        projectLoggedOut: () => initialState,
    },
})

export const { setProject, setAuthorizations } = projectSlice.actions

export default projectSlice.reducer
