import {Rate} from "@/types"
import {createSlice} from "@reduxjs/toolkit"

interface State {
    rates: Rate[]
}

const initialState: State = {
    rates: [],
}

const ratesSlice = createSlice({
    name: '/rates',
    initialState,
    reducers: {
        setRates: (state, {payload}: { payload: Rate[] }) => {
            state.rates = payload
            return state
        }
    },
})

export const {setRates} = ratesSlice.actions
export default ratesSlice.reducer
