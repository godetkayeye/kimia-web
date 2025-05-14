import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Box } from '@core/types/box';
import { Department } from '@core/types/department';
import { Currency } from '@core/types/currency';

interface SelectionsState {
    selectedBox?: Box;
    selectedDepartment?: Department;
    currentCurrency?: Currency;
}

const initialState: SelectionsState = {
    selectedBox: undefined,
    selectedDepartment: undefined,
    currentCurrency: undefined,
};

const selectionsSlice = createSlice({
    name: 'selections',
    initialState,
    reducers: {
        selectBox: (state, action: PayloadAction<Box | undefined>) => {
            state.selectedBox = action.payload;
        },
        selectDepartment: (state, action: PayloadAction<Department | undefined>) => {
            state.selectedDepartment = action.payload;
        },
        selectCurrency: (state, action: PayloadAction<Currency | undefined>) => {
            state.currentCurrency = action.payload;
        },
        resetSelections: (state) => {
            state.selectedBox = undefined;
            state.selectedDepartment = undefined;
            state.currentCurrency = undefined;
        },
    },
});

export const {
    selectBox,
    selectDepartment,
    selectCurrency,
    resetSelections,
} = selectionsSlice.actions;

export default selectionsSlice.reducer;