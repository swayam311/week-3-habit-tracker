import AuthForm from "../components/AuthForm";

function Login({ onLogin, onRegisterClick }) {
  return (
    <div className="auth-page">
      <AuthForm
        title="Welcome Back!"
        buttonText="Login"
        showName={false}
        onSubmit={onLogin}
      />

      <p className="auth-link">
        Don't have an account?{" "}
        <button onClick={onRegisterClick}>Register</button>
      </p>
    </div>
  );
}

export default Login;