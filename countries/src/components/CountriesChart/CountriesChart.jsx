import { useSelector, useDispatch } from 'react-redux';
import { selectVisibleCountries } from '../../store/selectors';
import { selectChartType, selectTheme, setChartType } from '../../store/uiSlice';
import ChartRenderer from './ChartRenderer';

import './countriesChart.scss';

const CountriesChart = () => {
    const dispatch = useDispatch();
    const countries = useSelector(selectVisibleCountries);
    const chartType = useSelector(selectChartType);
    const theme = useSelector(selectTheme);

    const chartData = countries.slice(0, 10).map((country) => ({
        name: country.name,
        area: Number(country.area?.kilometers) || 0
    }));

    return (
        <div className="countriesChart">
            <div className="countriesChart__header">
                <h3 className="countriesChart__title">
                    Area Comparison (Top {chartData.length} filtered countries, km²)
                </h3>
                <div className="countriesChart__controls">
                    <button
                        type="button"
                        className={`appHeader__btn ${chartType === 'bar' ? 'btn-active' : ''}`}
                        onClick={() => dispatch(setChartType('bar'))}
                    >
                        Стовпчиковий
                    </button>
                    <button
                        type="button"
                        className={`appHeader__btn ${chartType === 'line' ? 'btn-active' : ''}`}
                        onClick={() => dispatch(setChartType('line'))}
                    >
                        Лінійний
                    </button>
                </div>
            </div>

            {chartData.length === 0 ? (
                <div className="countriesChart__empty">Немає даних для побудови графіка</div>
            ) : (
                <ChartRenderer data={chartData} type={chartType} theme={theme} />
            )}
        </div>
    );
};

export default CountriesChart;