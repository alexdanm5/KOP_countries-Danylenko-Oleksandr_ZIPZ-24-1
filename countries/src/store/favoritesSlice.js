import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [] 
};

const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        toggleFavorite: (state, action) => {
            const name = action.payload;
            const exists = state.items.includes(name);
            if (exists) {
                state.items = state.items.filter((item) => item !== name);
            } else {
                state.items.push(name);
            }
        }
    }
});

export const { toggleFavorite } = favoritesSlice.actions;
export const selectFavorites = (state) => state.favorites.items;
export const selectIsFavorite = (name) => (state) =>
    state.favorites.items.includes(name);

export default favoritesSlice.reducer;