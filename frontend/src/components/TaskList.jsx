import React from 'react';

const TaskList = ({ tasks, onUpdate, onDelete }) => {
  if (!tasks.length) {
    return <p>No tasks yet.</p>;
  }

  const nextStatus = (status) => {
    if (status === 'pending') return 'in-progress';
    if (status === 'in-progress') return 'done';
    return 'pending';
  };

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task._id} className="card task-card">
          <div className="task-header">
            <h3>{task.title}</h3>
            <span className={`badge badge-${task.status}`}>{task.status}</span>
          </div>
          {task.description && <p>{task.description}</p>}
          <div className="task-actions">
            <button
              className="btn btn-secondary"
              onClick={() =>
                onUpdate(task._id, { status: nextStatus(task.status) })
              }
            >
              Set {nextStatus(task.status)}
            </button>
            <button
              className="btn btn-danger"
              onClick={() => onDelete(task._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;

