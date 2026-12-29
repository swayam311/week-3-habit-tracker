import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";
import Navbar from "./components/Navbar";
import sampleHabits from "./data/sampleHabits";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [habits, setHabits] = useState(sampleHabits);

  function handleLogin(formData) {
    const name = formData.email.split("@")[0];

    setUser({
      name: name,
      email: formData.email
    });

    setPage("dashboard");
  }

  function handleRegister(formData) {
    setUser({
      name: formData.name,
      email: formData.email
    });

    setPage("dashboard");
  }

  function handleLogout() {
    setUser(null);
    setPage("login");
  }

  function addHabit(habitData) {
    const newHabit = {
      id: Date.now(),
      name: habitData.name,
      description: habitData.description,
      completed: false
    };

    setHabits([...habits, newHabit]);
  }

  function toggleHabit(id) {
    setHabits(
      habits.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    );
  }

  function deleteHabit(id) {
    setHabits(habits.filter((habit) => habit.id !== id));
  }

  if (!user && page === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onRegisterClick={() => setPage("register")}
      />
    );
  }

  if (!user && page === "register") {
    return (
      <Register
        onRegister={handleRegister}
        onLoginClick={() => setPage("login")}
      />
    );
  }

  return (
    <div className="app-container">
      <Navbar
        userName={user.name}
        onNavigate={setPage}
        onLogout={handleLogout}
      />

      {page === "dashboard" && (
        <Dashboard
          user={user}
          habits={habits}
        />
      )}

      {page === "habits" && (
        <Habits
          habits={habits}
          onAddHabit={addHabit}
          onToggleHabit={toggleHabit}
          onDeleteHabit={deleteHabit}
        />
      )}
    </div>
  );
}

export default App;