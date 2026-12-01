import { createSlice } from '@reduxjs/toolkit';

export const INITIAL_FILTERS = {
    text: '',
    g20: false,
    g7: false,
    eu: false,
    nato: false,
    brics: false
};

const initialState = {
    filters: { ...INITIAL_FILTERS },
    sortBy: 'name',      
    sortOrder: 'asc',      
    onlyFavorites: false
};

const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setFilterField: (state, action) => {
            const { name, value } = action.payload;
            state.filters[name] = value;
        },
        setAllFilters: (state, action) => {
            state.filters = { ...INITIAL_FILTERS, ...action.payload };
        },
        resetFilters: (state) => {
            state.filters = { ...INITIAL_FILTERS };
            state.onlyFavorites = false;
        },
        setSort: (state, action) => {
            state.sortBy = action.payload.sortBy;
            state.sortOrder = action.payload.sortOrder;
        },
        toggleOnlyFavorites: (state) => {
            state.onlyFavorites = !state.onlyFavorites;
        }
    }
});

export const {
    setFilterField,
    setAllFilters,
    resetFilters,
    setSort,
    toggleOnlyFavorites
} = filtersSlice.actions;

export const selectFilters = (state) => state.filters.filters;
export const selectSort = (state) => ({
    sortBy: state.filters.sortBy,
    sortOrder: state.filters.sortOrder
});
export const selectOnlyFavorites = (state) => state.filters.onlyFavorites;

export default filtersSlice.reducer;