import { combineReducers } from '@reduxjs/toolkit'
import session from './sessionSlice'
import project from './projectSlice'

const reducer = combineReducers({
    session,
    project,
})

export default reducer
