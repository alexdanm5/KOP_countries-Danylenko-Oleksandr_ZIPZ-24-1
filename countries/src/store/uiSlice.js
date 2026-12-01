import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    theme: 'light',    
    chartType: 'bar'    
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
        },
        setChartType: (state, action) => {
            state.chartType = action.payload;
        }
    }
});

export const { toggleTheme, setChartType } = uiSlice.actions;
export const selectTheme = (state) => state.ui.theme;
export const selectChartType = (state) => state.ui.chartType;

export default uiSlice.reducer;