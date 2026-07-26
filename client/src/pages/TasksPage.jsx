import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

const API_URL = 'http://localhost:5000/api';

const TasksPage = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [editingTask, setEditingTask] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchTasks = () => {
    const token = localStorage.getItem('token');
    axios
      .get(`${API_URL}/tasks`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setTasks(res.data))
      .catch(() => setTasks([]));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreate = async (taskData) => {
    const token = localStorage.getItem('token');
    await axios.post(`${API_URL}/tasks`, taskData, { headers: { Authorization: `Bearer ${token}` } });
    setEditingTask(null);
    fetchTasks();
  };

  const handleUpdate = async (taskData) => {
    const token = localStorage.getItem('token');
    await axios.put(`${API_URL}/tasks/${editingTask._id}`, taskData, { headers: { Authorization: `Bearer ${token}` } });
    setEditingTask(null);
    fetchTasks();
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem('token');
    await axios.delete(`${API_URL}/tasks/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    setConfirmDelete(null);
    fetchTasks();
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
    const matchesCategory = categoryFilter === 'All' || task.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Task Workspace</h2>
          <p>Organize work with focus, clarity, and premium controls.</p>
        </div>
      </div>

      <div className="filters">
        <input placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option value="All">All Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Personal">Personal</option>
          <option value="Work">Work</option>
          <option value="Study">Study</option>
          <option value="Health">Health</option>
        </select>
      </div>
      <div className="task-layout">
        <div className="task-list">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TaskCard key={task._id} task={task} onEdit={() => setEditingTask(task)} onDelete={() => setConfirmDelete(task)} />
            ))
          ) : (
            <div className="empty-state">No tasks match the current filters. Try a different view.</div>
          )}
        </div>
        <div>
          {editingTask ? (
            <TaskForm key={editingTask._id} initialData={editingTask} onSubmit={handleUpdate} isEditing={true} />
          ) : (
            <TaskForm key="new" onSubmit={handleCreate} />
          )}
        </div>
      </div>

      {confirmDelete ? (
        <div className="modal-backdrop">
          <div className="modal-card">
            <h3>Delete task?</h3>
            <p>Are you sure you want to remove “{confirmDelete.title}”?</p>
            <div className="modal-actions">
              <button className="btn btn-light" onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={() => handleDelete(confirmDelete._id)}>Delete</button>
            </div>
          </div>
        </div>
      ) : null}

      <button className="fab" onClick={() => { setEditingTask(null); navigate('/tasks'); }}>＋</button>
    </div>
  );
};

export default TasksPage;
