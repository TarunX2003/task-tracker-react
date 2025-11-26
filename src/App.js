import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  // Load tasks from localStorage (only on first render)
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem('tasks');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Error reading tasks from localStorage', e);
      return [];
    }
  });

  const [filter, setFilter] = useState('all'); // all | active | completed

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Generate a simple unique id
  const createId = () => Date.now() + Math.random().toString(16).slice(2);

  const addTask = (title) => {
    if (!title.trim()) return;
    const newTask = {
      id: createId(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const updateTask = (id, newTitle) => {
    if (!newTitle.trim()) return;
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, title: newTitle.trim() } : task
      )
    );
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // all
  });

  return (
    <div className="app-wrapper">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <h1 className="h3 mb-3 text-center">Task Tracker ✅</h1>
                <p className="text-muted text-center mb-4">
                  Add, edit, complete, and delete your daily tasks.
                </p>

                <TaskForm onAddTask={addTask} />

                <div className="d-flex justify-content-between align-items-center mt-3 mb-2">
                  <div className="btn-group" role="group">
                    <button
                      type="button"
                      className={`btn btn-sm ${
                        filter === 'all' ? 'btn-primary' : 'btn-outline-primary'
                      }`}
                      onClick={() => setFilter('all')}
                    >
                      All
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${
                        filter === 'active'
                          ? 'btn-primary'
                          : 'btn-outline-primary'
                      }`}
                      onClick={() => setFilter('active')}
                    >
                      Active
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${
                        filter === 'completed'
                          ? 'btn-primary'
                          : 'btn-outline-primary'
                      }`}
                      onClick={() => setFilter('completed')}
                    >
                      Completed
                    </button>
                  </div>

                  <small className="text-muted">
                    Total: {tasks.length} | Done:{' '}
                    {tasks.filter((t) => t.completed).length}
                  </small>
                </div>

                <TaskList
                  tasks={filteredTasks}
                  onToggleTask={toggleTask}
                  onDeleteTask={deleteTask}
                  onUpdateTask={updateTask}
                />

                {tasks.some((t) => t.completed) && (
                  <div className="d-flex justify-content-end mt-3">
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={clearCompleted}
                    >
                      Clear completed
                    </button>
                  </div>
                )}
              </div>
            </div>

            <p className="text-center text-muted small mt-3">
              Built with React Hooks, localStorage & Bootstrap.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
