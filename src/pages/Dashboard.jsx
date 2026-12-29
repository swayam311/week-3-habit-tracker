function Dashboard({ user, habits }) {
  const totalHabits = habits.length;

  const completedHabits = habits.filter(
    (habit) => habit.completed
  ).length;

  const remainingHabits = totalHabits - completedHabits;

  const progress =
    totalHabits === 0
      ? 0
      : Math.round((completedHabits / totalHabits) * 100);

  return (
    <div className="dashboard">
      <h1>Welcome, {user.name}!</h1>
      <p>Track your daily habits and build a better routine.</p>

      <div className="stats-container">
        <div className="stat-card">
          <h2>{totalHabits}</h2>
          <p>Total Habits</p>
        </div>

        <div className="stat-card">
          <h2>{completedHabits}</h2>
          <p>Completed Habits</p>
        </div>

        <div className="stat-card">
          <h2>{remainingHabits}</h2>
          <p>Remaining Habits</p>
        </div>
      </div>

      <div className="progress-card">
        <h2>Daily Progress</h2>
        <h3>{progress}%</h3>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p>
          {completedHabits} out of {totalHabits} habits completed
        </p>
      </div>
    </div>
  );
}

export default Dashboard;