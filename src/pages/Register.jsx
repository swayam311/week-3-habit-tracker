import AuthForm from "../components/AuthForm";

function Register({ onRegister, onLoginClick }) {
  return (
    <div className="auth-page">
      <AuthForm
        title="Create Account"
        buttonText="Register"
        showName={true}
        onSubmit={onRegister}
      />

      <p className="auth-link">
        Already have an account?{" "}
        <button onClick={onLoginClick}>Login</button>
      </p>
    </div>
  );
}

export default Register;