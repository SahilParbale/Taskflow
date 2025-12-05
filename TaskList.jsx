import TaskCard from './TaskCard';

const TaskList = ({ tasks, onEdit, onDelete }) => {
    if (!tasks || tasks.length === 0) {
        return (
            <div className="task-list-empty">
                <div className="task-list-empty-icon">📝</div>
                <h3>No tasks found</h3>
                <p style={{ color: 'var(--color-text-secondary)', marginTop: 'var(--spacing-sm)' }}>
                    Create your first task using voice input or the manual form above
                </p>
            </div>
        );
    }

    return (
        <div className="task-list">
            {tasks.map(task => (
                <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
};

export default TaskList;
