import { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router';
import { Provider, useSelector } from 'react-redux';
import { store } from '../../store/store';
import { selectTheme } from '../../store/uiSlice';

import CardList from '../CardList/CardList';
import CountryDetail from '../CountryDetails/CountryDetails';

const AppContent = () => {
    const theme = useSelector(selectTheme);

    useEffect(() => {
        document.body.className = theme;
    }, [theme]);

    return (
        <div className="app">
            <Router>
                <Routes>
                    <Route path="/" element={<CardList />} />
                    <Route path="/country/:name" element={<CountryDetail />} />
                </Routes>
            </Router>
        </div>
    );
};

const App = () => {
    return (
        <Provider store={store}>
            <AppContent />
        </Provider>
    );
};

export default App;