import { formatDate, isOverdue } from '../utils/voiceParser';

const TaskCard = ({ task, onEdit, onDelete }) => {
    const priorityClass = `badge-priority-${task.priority.toLowerCase()}`;
    const overdue = task.dueDate && isOverdue(task.dueDate);

    const getPriorityColor = (priority) => {
        const colors = {
            Low: 'var(--color-priority-low)',
            Medium: 'var(--color-priority-medium)',
            High: 'var(--color-priority-high)',
            Critical: 'var(--color-priority-critical)',
        };
        return colors[priority] || colors.Medium;
    };

    const getStatusColor = (status) => {
        const colors = {
            'To Do': 'var(--color-status-todo)',
            'In Progress': 'var(--color-status-progress)',
            'Done': 'var(--color-status-done)',
            'Cancelled': 'var(--color-status-cancelled)',
        };
        return colors[status] || colors['To Do'];
    };

    return (
        <div
            className="task-card"
            style={{ '--priority-color': getPriorityColor(task.priority) }}
        >
            <div className="task-card-header">
                <div style={{ flex: 1 }}>
                    <h3 className="task-card-title">{task.title}</h3>
                </div>
            </div>

            {task.description && (
                <p className="task-card-description">{task.description}</p>
            )}

            <div className="task-card-meta">
                <span className={`badge ${priorityClass}`}>
                    {task.priority === 'Critical' && '🔥'}
                    {task.priority === 'High' && '⚡'}
                    {task.priority === 'Medium' && '📌'}
                    {task.priority === 'Low' && '💤'}
                    {' '}{task.priority}
                </span>

                <span
                    className="badge badge-status"
                    style={{
                        '--status-bg': `${getStatusColor(task.status)}20`,
                        '--status-color': getStatusColor(task.status),
                    }}
                >
                    {task.status === 'Done' && '✅'}
                    {task.status === 'In Progress' && '🔄'}
                    {task.status === 'To Do' && '📋'}
                    {task.status === 'Cancelled' && '❌'}
                    {' '}{task.status}
                </span>

                {task.dueDate && (
                    <span className={`due-date ${overdue ? 'overdue' : ''}`}>
                        {overdue ? '⚠️' : '📅'} {formatDate(task.dueDate)}
                    </span>
                )}
            </div>

            <div className="task-card-actions">
                <button
                    className="btn btn-secondary btn-icon"
                    onClick={() => onEdit(task)}
                    title="Edit task"
                >
                    ✏️
                </button>
                <button
                    className="btn btn-danger btn-icon"
                    onClick={() => onDelete(task._id)}
                    title="Delete task"
                >
                    🗑️
                </button>
            </div>
        </div>
    );
};

export default TaskCard;
