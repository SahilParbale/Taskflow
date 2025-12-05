import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  selectFilteredTasks,
} from './store/slices/tasksSlice';
import VoiceInput from './components/VoiceInput';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import './index.css';

function App() {
  const dispatch = useDispatch();
  const filteredTasks = useSelector(selectFilteredTasks);
  const { loading, error, filters } = useSelector(state => state.tasks);

  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [showVoiceInput, setShowVoiceInput] = useState(false);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  useEffect(() => {
    // Refetch when filters change
    const params = {};
    if (filters.status) params.status = filters.status;
    if (filters.priority) params.priority = filters.priority;
    if (filters.search) params.search = filters.search;

    dispatch(fetchTasks(params));
  }, [filters, dispatch]);

  const handleVoiceTaskParsed = (parsedTask) => {
    dispatch(createTask(parsedTask));
    setShowVoiceInput(false);
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch(deleteTask(taskId));
    }
  };

  const handleFormSubmit = (taskData) => {
    if (editingTask) {
      dispatch(updateTask({ id: editingTask._id, taskData }));
    } else {
      dispatch(createTask(taskData));
    }
    setShowModal(false);
    setEditingTask(null);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingTask(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">⚡ TaskFlow</h1>
        <p className="app-subtitle">
          Linear-inspired task tracking with intelligent voice input
        </p>
      </header>

      <div className="controls-bar">
        <SearchBar />
        <FilterBar />
        <button
          className="btn btn-secondary"
          onClick={() => setShowVoiceInput(!showVoiceInput)}
        >
          🎤 {showVoiceInput ? 'Hide' : 'Show'} Voice Input
        </button>
        <button className="btn btn-primary" onClick={handleCreateTask}>
          ➕ New Task
        </button>
      </div>

      {showVoiceInput && (
        <VoiceInput onTaskParsed={handleVoiceTaskParsed} />
      )}

      {error && (
        <div
          style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid var(--color-error)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--spacing-md)',
            marginBottom: 'var(--spacing-lg)',
            color: 'var(--color-error)',
          }}
        >
          ⚠️ {error}
        </div>
      )}

      {loading && (
        <div className="text-center" style={{ padding: 'var(--spacing-xl)' }}>
          <div className="spinner" style={{ width: '40px', height: '40px' }}></div>
        </div>
      )}

      <TaskList
        tasks={filteredTasks}
        onEdit={handleEditTask}
        onDelete={handleDeleteTask}
      />

      {showModal && (
        <div className="modal-overlay" onClick={handleModalClose}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                {editingTask ? '✏️ Edit Task' : '➕ Create New Task'}
              </h2>
              <button className="modal-close" onClick={handleModalClose}>
                ×
              </button>
            </div>
            <TaskForm
              task={editingTask}
              onSubmit={handleFormSubmit}
              onCancel={handleModalClose}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
