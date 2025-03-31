import { combineReducers } from '@reduxjs/toolkit'
import session from './sessionSlice.ts'
import user from './userSlice.ts'

const reducer = combineReducers({
    session,
    user,
})

export default reducer
