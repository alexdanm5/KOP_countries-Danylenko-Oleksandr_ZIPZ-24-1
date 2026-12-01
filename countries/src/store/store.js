import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice';
import filtersReducer from './filtersSlice';
import favoritesReducer from './favoritesSlice';
import countriesReducer from './countriesSlice';

export const store = configureStore({
    reducer: {
        ui: uiReducer,
        filters: filtersReducer,
        favorites: favoritesReducer,
        countries: countriesReducer
    }
});