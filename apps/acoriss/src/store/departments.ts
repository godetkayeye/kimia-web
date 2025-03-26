import {Department} from "@/types"
import {createSlice} from "@reduxjs/toolkit"

interface State {
    departments: Department[]
    selected?: Department
}

const initialState: State = {
    departments: [],
    selected: undefined
}

const departmentsSlice = createSlice({
    name: '/departments',
    initialState,
    reducers: {
        setDepartments: (state, {payload}: { payload: Department[] }) => {
            state.departments = payload
            if (payload.length) {
                state.selected = payload[0]
            }
            return state
        },
        selectDepartment: (state, {payload}) => {
            state.selected = payload
            return state
        }
    }
})

export const {selectDepartment, setDepartments} = departmentsSlice.actions
export default departmentsSlice.reducer
