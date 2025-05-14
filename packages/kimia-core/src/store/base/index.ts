import { combineReducers } from '@reduxjs/toolkit'
import common from './commonSlice.ts'

const reducer = combineReducers({
    common,
})

export default reducer
