const Navbar = ({ user, logout, darkMode, setDarkMode }) => {
  return (
    <header className="navbar">
      <div className="brand-block">
        <div className="brand-icon">✓</div>
        <div>
          <div className="brand">Smart Task Manager</div>
          <div className="brand-subtitle">Plan, track, complete</div>
        </div>
      </div>
      <div className="nav-actions">
        <button className="btn btn-light theme-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
        <span className="user-pill">Hello, {user?.name}</span>
        <button className="btn btn-light" onClick={logout}>Logout</button>
      </div>
    </header>
  );
};

export default Navbar;
