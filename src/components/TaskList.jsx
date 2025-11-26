import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggleTask, onDeleteTask, onUpdateTask }) {
  if (tasks.length === 0) {
    return (
      <p className="text-muted mt-3 mb-0 text-center">
        No tasks to show. Add one above 👆
      </p>
    );
  }

  return (
    <ul className="list-group mt-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
          onUpdateTask={onUpdateTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
