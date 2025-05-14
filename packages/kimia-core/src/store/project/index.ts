import { combineReducers } from '@reduxjs/toolkit'
import session from './sessionSlice.ts'
import project from './projectSlice.ts'

const reducer = combineReducers({
    session,
    project,
})

export default reducer
