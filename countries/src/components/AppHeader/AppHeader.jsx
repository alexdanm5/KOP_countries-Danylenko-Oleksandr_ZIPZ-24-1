import { useDispatch, useSelector } from 'react-redux';
import { selectTheme, toggleTheme } from '../../store/uiSlice';
import {
    selectSort,
    setSort,
    selectOnlyFavorites,
    toggleOnlyFavorites
} from '../../store/filtersSlice';
import { selectFavorites } from '../../store/favoritesSlice';

import Searcher from '../Searcher/Searcher';
import './appHeader.scss';

const AppHeader = () => {
    const dispatch = useDispatch();
    const theme = useSelector(selectTheme);
    const { sortBy, sortOrder } = useSelector(selectSort);
    const onlyFavorites = useSelector(selectOnlyFavorites);
    const favorites = useSelector(selectFavorites);

    const BUTTONS = [
        { id: 'nameAsc', label: 'Sort by country A-Z', sortBy: 'name', sortOrder: 'asc' },
        { id: 'nameDesc', label: 'Sort by country Z-A', sortBy: 'name', sortOrder: 'desc' },
        { id: 'area', label: 'Sort by area of country', sortBy: 'area', sortOrder: 'desc' }
    ];

    return (
        <div className="appHeader">
            <div className="appHeader__search">
                <Searcher />
            </div>

            <div className="appHeader__btns">
                {BUTTONS.map((btn) => {
                    const isActive = sortBy === btn.sortBy && sortOrder === btn.sortOrder;
                    return (
                        <button
                            key={btn.id}
                            type="button"
                            className={`appHeader__btn ${isActive ? 'btn-active' : ''}`}
                            onClick={() =>
                                dispatch(setSort({ sortBy: btn.sortBy, sortOrder: btn.sortOrder }))
                            }
                        >
                            {btn.label}
                        </button>
                    );
                })}

                <button
                    type="button"
                    className={`appHeader__btn ${onlyFavorites ? 'btn-active' : ''}`}
                    onClick={() => dispatch(toggleOnlyFavorites())}
                >
                    ★ Обране ({favorites.length})
                </button>

                <button
                    type="button"
                    className="appHeader__btn"
                    onClick={() => dispatch(toggleTheme())}
                >
                    {theme === 'light' ? '🌙 Темна' : '☀️ Світла'}
                </button>
            </div>
        </div>
    );
};

export default AppHeader;