import { useState } from 'react';

const TaskForm = ({ onSubmit, initialData = {}, isEditing = false }) => {
  const [form, setForm] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    priority: initialData.priority || 'Medium',
    deadline: initialData.deadline || '',
    status: initialData.status || 'Pending',
    category: initialData.category || 'Personal',
    note: initialData.note || '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, category: form.category || 'Personal' });
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <div className="form-heading">
        <h3>{isEditing ? 'Edit Task' : 'Create a new task'}</h3>
        <span className="badge-accent">✨ Creative planning</span>
      </div>
      <p className="small-note">Give your task a clear goal, a priority, and a finishing date.</p>

      <input name="title" value={form.title} onChange={handleChange} placeholder="Task title" required />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="What needs to be done?" />

      <div className="form-grid">
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <select name="category" value={form.category} onChange={handleChange}>
          <option value="Personal">Personal</option>
          <option value="Work">Work</option>
          <option value="Study">Study</option>
          <option value="Health">Health</option>
        </select>
      </div>

      <input type="date" name="deadline" value={form.deadline} onChange={handleChange} />
      <textarea name="note" value={form.note} onChange={handleChange} placeholder="Extra note or motivation" />

      <select name="status" value={form.status} onChange={handleChange}>
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
      </select>

      <button className="btn" type="submit">{isEditing ? 'Update Task' : 'Create Task'}</button>
    </form>
  );
};

export default TaskForm;
