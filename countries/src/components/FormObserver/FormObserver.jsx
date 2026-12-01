import { useEffect } from 'react';
import { useFormikContext } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useDebounce } from '../../hooks/useDebounse';
import { selectFilters, setFilterField } from '../../store/filtersSlice';

const FormObserver = () => {
    const dispatch = useDispatch();
    const { values } = useFormikContext();
    const filters = useSelector(selectFilters);

    const debouncedText = useDebounce(values.text, 400);

    useEffect(() => {
        if (debouncedText !== filters.text) {
            dispatch(setFilterField({ name: 'text', value: debouncedText }));
        }
    }, [debouncedText]);

    return null;
};

export default FormObserver;