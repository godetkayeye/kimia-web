import {CURRENCY_CODE} from "@core/config/constants"
import {Currency} from "@/types"
import {createSlice} from "@reduxjs/toolkit"

interface State {
    currencies: Currency[]
    current?: Currency
}

const initialState: State = {
    currencies: [],
    current: {
        id: 0,
        min: CURRENCY_CODE,
    },
}

const currenciesSlice = createSlice({
    name: '/currencies',
    initialState,
    reducers: {
        selectCurrency: (state, {payload}) => {
            state.current = payload
            return state
        },
        setCurrencies: (state, {payload}: { payload: Currency[] }) => {
            state.currencies = payload
            return state
        }
    },
})

export const {selectCurrency, setCurrencies} = currenciesSlice.actions
export default currenciesSlice.reducer
