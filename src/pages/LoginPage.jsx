import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/auth";
import "./LoginPage.css";

export default function LoginPage() {
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const success = loginUser(login, password, remember);
    if (success) {
      navigate("/dashboard");
    } else {
      setError("Invalid login or password");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2 className="login-title">Log to Weather App</h2>

        <label className="login-label">
          Username:
          <input
            className="login-input"
            type="text"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            placeholder="Enter username..."
          />
        </label>

        <label className="login-label">
          Password:
          <input
            className="login-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password..."
          />
        </label>

        <div className="remember-row">
          <label className="remember-label">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Remember me
          </label>
        </div>

        {error && <p className="login-error">{error}</p>}

        <button className="login-button" type="submit">
          Sign in
        </button>
      </form>
    </div>
  );
}
