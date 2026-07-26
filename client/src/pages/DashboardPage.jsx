import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const DashboardPage = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios
      .get(`${API_URL}/tasks`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setTasks(res.data))
      .catch(() => setTasks([]))
      .finally(() => setLoading(false));
  }, []);

  const stats = {
    total: tasks.length,
    completed: tasks.filter((task) => task.status === 'Completed').length,
    pending: tasks.filter((task) => task.status === 'Pending').length,
    high: tasks.filter((task) => task.priority === 'High').length,
    overdue: tasks.filter((task) => task.status !== 'Completed' && task.deadline && new Date(task.deadline) < new Date()).length,
  };

  const completionRate = tasks.length ? Math.round((stats.completed / tasks.length) * 100) : 0;
  const recentTasks = [...tasks].slice(0, 4);
  const today = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });

  if (loading) {
    return <div className="skeleton-card">Loading your productivity workspace...</div>;
  }

  return (
    <div className="dashboard-shell">
      <div className="page-header">
        <div>
          <h2>Good morning, {user?.name} 👋</h2>
          <p>{today} • Stay focused and ship your priorities.</p>
        </div>
      </div>

      <div className="card hero-card">
        <div>
          <span className="hero-badge">Daily Focus</span>
          <h3>Keep your day moving</h3>
          <p>Track priorities, deadlines, and completed work in one clear workspace.</p>
        </div>
        <div className="hero-side">
          <div className="progress-ring">
            <span>{completionRate}%</span>
          </div>
          <div className="small-note">{stats.pending} pending • {stats.completed} completed</div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="card stat-card"><h3>{stats.total}</h3><p>Total Tasks</p></div>
        <div className="card stat-card"><h3>{stats.completed}</h3><p>Completed</p></div>
        <div className="card stat-card"><h3>{stats.pending}</h3><p>Pending</p></div>
        <div className="card stat-card"><h3>{stats.high}</h3><p>High Priority</p></div>
        <div className="card stat-card"><h3>{stats.overdue}</h3><p>Overdue</p></div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h3>Recent tasks</h3>
          {recentTasks.length > 0 ? (
            <div className="recent-list">
              {recentTasks.map((task) => (
                <div key={task._id} className="recent-item">
                  <span>{task.title}</span>
                  <span className="small-note">{task.priority}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">No tasks yet. Add your first task to get started.</p>
          )}
        </div>

        <div className="card">
          <h3>Quick insights</h3>
          <div className="insight-list">
            <div className="insight-row"><span>Productivity quote</span><strong>Small steps build big momentum.</strong></div>
            <div className="insight-row"><span>Focus streak</span><strong>🔥 5 day rhythm</strong></div>
            <div className="insight-row"><span>Upcoming deadlines</span><strong>{stats.overdue + stats.pending} tasks need attention</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
