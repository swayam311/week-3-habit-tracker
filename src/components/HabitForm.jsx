import { useState } from "react";

function HabitForm({ onAddHabit }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    onAddHabit({
      name,
      description
    });

    setName("");
    setDescription("");
  }

  return (
    <div className="habit-form">
      <h2>Add New Habit</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Habit Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <button type="submit">Add Habit</button>
      </form>
    </div>
  );
}

export default HabitForm;