const TaskCard = ({ task, onEdit, onDelete }) => {
  const isOverdue = task.status !== 'Completed' && task.deadline && new Date(task.deadline) < new Date();
  const statusLabel = task.status === 'Completed' ? 'Completed' : isOverdue ? 'Overdue' : 'Pending';

  return (
    <div className="task-card card">
      <div className="task-top">
        <h4>{task.title}</h4>
        <div style={{ display: 'flex', gap: '8px' }}>
          <span className={`pill ${task.priority.toLowerCase()}`}>{task.priority}</span>
          <span className={`pill status-${statusLabel.toLowerCase()}`}>{statusLabel}</span>
        </div>
      </div>
      <p>{task.description || 'No description added yet.'}</p>
      <div className="meta-row">
        <span>📅 {task.deadline || 'No deadline'}</span>
        <span>🏷️ {task.category || 'Personal'}</span>
      </div>
      {task.note ? <p className="note-text">💡 {task.note}</p> : null}
      <div className="task-actions">
        <button className="btn btn-light" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn btn-danger" onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </div>
  );
};

export default TaskCard;
