import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../store/slices/tasksSlice';

const SearchBar = () => {
    const dispatch = useDispatch();
    const searchQuery = useSelector(state => state.tasks.filters.search);

    const handleSearch = (e) => {
        dispatch(setFilter({ search: e.target.value }));
    };

    return (
        <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
                type="text"
                className="search-input"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={handleSearch}
            />
        </div>
    );
};

export default SearchBar;
