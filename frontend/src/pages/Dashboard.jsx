import React, { useEffect, useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import Alert from '../components/Alert';
import { getTasks, createTask, updateTask, deleteTask } from '../api/taskApi';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getTasks();
      setTasks(data.tasks || []);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to load tasks';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreate = async (payload) => {
    setError('');
    setMessage('');
    try {
      const data = await createTask(payload);
      setTasks((prev) => [data.task, ...prev]);
      setMessage('Task created');
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.msg ||
        'Failed to create task';
      setError(msg);
    }
  };

  const handleUpdate = async (id, payload) => {
    setError('');
    setMessage('');
    try {
      const data = await updateTask(id, payload);
      setTasks((prev) =>
        prev.map((t) => (t._id === id ? data.task : t))
      );
      setMessage('Task updated');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update task';
      setError(msg);
    }
  };

  const handleDelete = async (id) => {
    setError('');
    setMessage('');
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      setMessage('Task deleted');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to delete task';
      setError(msg);
    }
  };

  return (
    <div className="page">
      <h2>Dashboard</h2>
      <Alert type="success" message={message} />
      <Alert type="error" message={error} />
      <div className="grid">
        <TaskForm onSubmit={handleCreate} loading={loading} />
        <div className="card">
          <h3>Your Tasks</h3>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <TaskList
              tasks={tasks}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

