import HabitItem from "./HabitItem";

function HabitList({ habits, onToggleHabit, onDeleteHabit }) {
  return (
    <div className="habit-list">
      <h2>My Daily Habits</h2>

      {habits.length === 0 ? (
        <p>No habits added yet. Start by adding a new habit!</p>
      ) : (
        habits.map((habit) => (
          <HabitItem
            key={habit.id}
            habit={habit}
            onToggleHabit={onToggleHabit}
            onDeleteHabit={onDeleteHabit}
          />
        ))
      )}
    </div>
  );
}

export default HabitList;