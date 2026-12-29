import { useState } from "react";

function AuthForm({ title, buttonText, showName, onSubmit }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    onSubmit({
      name,
      email,
      password
    });
  }

  return (
    <div className="auth-card">
      <h1>{title}</h1>

      <form onSubmit={handleSubmit}>
        {showName && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        )}

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button type="submit">{buttonText}</button>
      </form>
    </div>
  );
}

export default AuthForm;