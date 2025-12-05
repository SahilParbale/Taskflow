import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../store/slices/tasksSlice';

const FilterBar = () => {
    const dispatch = useDispatch();
    const filters = useSelector(state => state.tasks.filters);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        dispatch(setFilter({ [name]: value }));
    };

    return (
        <div className="filter-bar">
            <select
                name="status"
                className="filter-select"
                value={filters.status}
                onChange={handleFilterChange}
            >
                <option value="">All Statuses</option>
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
                <option value="Cancelled">Cancelled</option>
            </select>

            <select
                name="priority"
                className="filter-select"
                value={filters.priority}
                onChange={handleFilterChange}
            >
                <option value="">All Priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
            </select>
        </div>
    );
};

export default FilterBar;
