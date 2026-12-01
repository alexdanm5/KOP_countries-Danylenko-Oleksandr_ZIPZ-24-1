import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useCountriesService from '../../services/CountriesService';
import { selectFilters } from '../../store/filtersSlice';
import { setCountriesList } from '../../store/countriesSlice';
import { selectVisibleCountries } from '../../store/selectors';

import Spinner from '../Spinner/Spinner';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import AppHeader from '../AppHeader/AppHeader';
import CountriesChart from '../CountriesChart/CountriesChart';
import Card from '../Card/Card';

import './cardList.scss';

const CardList = () => {
    const dispatch = useDispatch();
    const filters = useSelector(selectFilters);
    const visibleCountries = useSelector(selectVisibleCountries);

    const { loading, error, getFilteredCountries } = useCountriesService();

    useEffect(() => {
        getFilteredCountries(filters, 0).then((data) => {
            dispatch(setCountriesList(data));
        });
    }, [filters]);

    const errorMessage = error ? <ErrorMessage /> : null;
    const spinner = loading ? <Spinner /> : null;

    return (
        <div className="widgetsLayout">
            <AppHeader />

            {!loading && !error && <CountriesChart />}

            <div className="widgetsLayout__wrapper">
                {errorMessage}
                {spinner}
                {loading
                    ? null
                    : visibleCountries.map((item) => (
                          <Card key={item.name} country={item} />
                      ))}
            </div>
        </div>
    );
};

export default CardList;