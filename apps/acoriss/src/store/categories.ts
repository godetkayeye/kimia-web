import {Category} from "@/types"
import {createSlice} from "@reduxjs/toolkit"

interface State {
    categories: Category[]
}

const initialState: State = {
    categories: [],
}

const categoriesSlice = createSlice({
    name: '/categories',
    initialState,
    reducers: {
        setCategories: (state, {payload}: { payload: Category[] }) => {
            state.categories = payload
            return state
        }
    },
})

export const {setCategories} = categoriesSlice.actions
export default categoriesSlice.reducer
