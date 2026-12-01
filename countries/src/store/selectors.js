import { createSelector } from '@reduxjs/toolkit';
import { selectCountriesList } from './countriesSlice';
import { selectFavorites } from './favoritesSlice';
import { selectOnlyFavorites } from './filtersSlice';

export const selectVisibleCountries = createSelector(
    [
        selectCountriesList,
        selectFavorites,
        selectOnlyFavorites,
        (state) => state.filters.sortBy,
        (state) => state.filters.sortOrder
    ],
    (countries, favorites, onlyFavorites, sortBy, sortOrder) => {
        const filtered = onlyFavorites
            ? countries.filter((c) => favorites.includes(c.name))
            : countries;

        return [...filtered].sort((a, b) => {
            if (sortBy === 'name') {
                return sortOrder === 'asc'
                    ? a.name.localeCompare(b.name)
                    : b.name.localeCompare(a.name);
            }
            if (sortBy === 'area') {
                const areaA = Number(a.area?.kilometers) || 0;
                const areaB = Number(b.area?.kilometers) || 0;
                return sortOrder === 'asc' ? areaA - areaB : areaB - areaA;
            }
            return 0;
        });
    }
);