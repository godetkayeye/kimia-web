import {combineReducers} from '@reduxjs/toolkit'
import session from './sessionSlice.ts'
import establishment from './establishmentSlice.ts'

const reducer = combineReducers({
    session,
    establishment,
})

export default reducer
