import React, { useState } from 'react';

function TaskItem({ task, onToggleTask, onDeleteTask, onUpdateTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);

  const handleSave = () => {
    onUpdateTask(task.id, draftTitle);
    setIsEditing(false);
  };

  return (
    <li className="list-group-item d-flex align-items-center justify-content-between">
      <div className="d-flex align-items-center flex-grow-1">
        <input
          type="checkbox"
          className="form-check-input me-2"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />

        {isEditing ? (
          <input
            type="text"
            className="form-control form-control-sm"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
          />
        ) : (
          <span
            style={{
              textDecoration: task.completed ? 'line-through' : 'none',
              opacity: task.completed ? 0.6 : 1,
            }}
          >
            {task.title}
          </span>
        )}
      </div>

      <div className="ms-2 btn-group btn-group-sm">
        {isEditing ? (
          <>
            <button className="btn btn-primary" onClick={handleSave}>
              Save
            </button>
            <button
              className="btn btn-outline-secondary"
              onClick={() => {
                setIsEditing(false);
                setDraftTitle(task.title);
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              className="btn btn-outline-primary"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              className="btn btn-outline-danger"
              onClick={() => onDeleteTask(task.id)}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default TaskItem;
