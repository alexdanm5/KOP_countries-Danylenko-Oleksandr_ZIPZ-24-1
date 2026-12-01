import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    list: [],
    detailsCache: {} 
};

const countriesSlice = createSlice({
    name: 'countries',
    initialState,
    reducers: {
        setCountriesList: (state, action) => {
            state.list = action.payload;
        },
        cacheCountryDetails: (state, action) => {
            const { name, data } = action.payload;
            state.detailsCache[name.toLowerCase()] = data;
        }
    }
});

export const { setCountriesList, cacheCountryDetails } = countriesSlice.actions;
export const selectCountriesList = (state) => state.countries.list;
export const selectCachedCountry = (name) => (state) =>
    name ? state.countries.detailsCache[name.toLowerCase()] : null;

export default countriesSlice.reducer;