import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import useCountriesService from '../../services/CountriesService';
import { cacheCountryDetails, selectCachedCountry } from '../../store/countriesSlice';
import { toggleFavorite, selectIsFavorite } from '../../store/favoritesSlice';

import Spinner from '../Spinner/Spinner';
import ErrorMessage from '../ErrorMessage/ErrorMessage';

import './details.scss';

const CountryDetails = () => {
    const { name } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const country = useSelector(selectCachedCountry(name));
    const isFavorite = useSelector(selectIsFavorite(country?.name || name));

    const { loading, error, getCountry } = useCountriesService();

    useEffect(() => {
        if (!country && name) {
            getCountry(name).then((countryData) => {
                if (countryData) {
                    dispatch(cacheCountryDetails({ name, data: countryData }));
                }
            });
        }
    }, [name, country]);

    if (loading && !country) return <div className="details"><Spinner /></div>;
    if (error && !country) {
        return (
            <div className="details">
                <button onClick={() => navigate(-1)} className="details__btn">← Go Back</button>
                <ErrorMessage />
            </div>
        );
    }
    if (!country) {
        return (
            <div className="details">
                <button onClick={() => navigate(-1)} className="details__btn">← Go Back</button>
                <div className="details__text">Country "{name}" not found</div>
            </div>
        );
    }

    return (
        <div className="details">
            <div className="details__controls">
                <button onClick={() => navigate(-1)} className="details__btn">
                    ← Go Back
                </button>
                <button
                    type="button"
                    className={`info__favBtn ${isFavorite ? 'fav-active' : ''}`}
                    onClick={() => dispatch(toggleFavorite(country.name))}
                >
                    {isFavorite ? '★ Видалити з обраного' : '☆ Додати в обране'}
                </button>
            </div>

            <div className="details__header">
                <img className="details__img" src={country.flag} alt={country.name} />
                <div className="details__names">
                    <h2 className="details__name">Name: {country.name}</h2>
                    <h3 className="details__name">Official Name: {country.officialName}</h3>
                    <div className="details__descr">{country.longDescription}</div>
                </div>
            </div>

            <div className="details__info">
                <div className="details__text">Region: {country.region}</div>
                <div className="details__text">Population: {country.population?.toLocaleString()}</div>
                <div className="details__text">Currency: {country.currencies}</div>
                <div className="details__text">Government Type: {country.governmentType}</div>
            </div>
        </div>
    );
};

export default CountryDetails;