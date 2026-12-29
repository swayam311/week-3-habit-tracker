function HabitItem({ habit, onToggleHabit, onDeleteHabit }) {
  return (
    <div className="habit-item">
      <div>
        <h3>{habit.name}</h3>
        <p>{habit.description}</p>

        <span>
          {habit.completed ? "Completed" : "Not Completed"}
        </span>
      </div>

      <div className="habit-actions">
        <button onClick={() => onToggleHabit(habit.id)}>
          {habit.completed ? "Undo" : "Complete"}
        </button>

        <button onClick={() => onDeleteHabit(habit.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default HabitItem;