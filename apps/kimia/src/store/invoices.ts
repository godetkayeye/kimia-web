import {createSlice} from "@reduxjs/toolkit";

type State = {
    selected?: string
}

const initialState: State = {
    selected: undefined
}

const invoicesSlice = createSlice({
    name: 'invoices',
    initialState,
    reducers: {
        select: (state, {payload}: { payload: string }) => {
            state.selected = payload
            return state
        },
        unselect: (state) => {
            state.selected = undefined
            return state
        }
    },
})

export const {select, unselect} = invoicesSlice.actions
export default invoicesSlice.reducer
