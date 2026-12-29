function Navbar({ userName, onNavigate, onLogout }) {
  return (
    <nav className="navbar">
      <h2>Habit Tracker</h2>

      <div className="nav-links">
        <button onClick={() => onNavigate("dashboard")}>
          Dashboard
        </button>

        <button onClick={() => onNavigate("habits")}>
          My Habits
        </button>

        <span>Hi, {userName}</span>

        <button onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;