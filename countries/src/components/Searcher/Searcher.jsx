import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form, Field } from 'formik';
import {
    INITIAL_FILTERS,
    selectFilters,
    setFilterField,
    setAllFilters,
    resetFilters
} from '../../store/filtersSlice';

import Categories from '../Categories/Categories';
import FormObserver from '../FormObserver/FormObserver';
import './searcher.scss';

const CHECKBOXES = [
    { id: 1, name: 'g20', label: 'Are members of the G20' },
    { id: 2, name: 'g7', label: 'Are members of the G7' },
    { id: 3, name: 'eu', label: 'Are members of the EU' },
    { id: 4, name: 'nato', label: 'Are members of the NATO' },
    { id: 5, name: 'brics', label: 'Are members of the BRICS' }
];

const Searcher = () => {
    const dispatch = useDispatch();
    const filters = useSelector(selectFilters);

    return (
        <div className="searcher">
            <Formik
                initialValues={filters}
                onSubmit={(values) => {
                    dispatch(setAllFilters(values));
                }}
            >
                {({ isSubmitting, resetForm }) => (
                    <Form className="searcher__form">
                        <FormObserver />
                        <Field className="searcher__input" type="text" name="text" />

                        <div className="searcher__categories">
                            <Categories>
                                {CHECKBOXES.map((item) => (
                                    <li key={item.id}>
                                        <label>
                                            <Field name={item.name}>
                                                {({ field, form }) => (
                                                    <input
                                                        {...field}
                                                        type="checkbox"
                                                        checked={field.value === true}
                                                        onChange={(e) => {
                                                            const isChecked = e.target.checked;
                                                            form.setFieldValue(item.name, isChecked);
                                                            dispatch(
                                                                setFilterField({
                                                                    name: item.name,
                                                                    value: isChecked
                                                                })
                                                            );
                                                        }}
                                                    />
                                                )}
                                            </Field>
                                            {' '}
                                            {item.label}
                                        </label>
                                    </li>
                                ))}
                            </Categories>
                        </div>

                        <button className="searcher__btn" type="submit" disabled={isSubmitting}>
                            Search
                        </button>
                        <button
                            className="searcher__btn"
                            type="button"
                            onClick={() => {
                                resetForm({ values: INITIAL_FILTERS });
                                dispatch(resetFilters());
                            }}
                        >
                            Reset
                        </button>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default Searcher;