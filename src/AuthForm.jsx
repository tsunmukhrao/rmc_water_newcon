import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './App.css';


export default function AuthForm() {
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setMessage('Login is not connected to a backend yet.');
  }

  return (
    <div className="auth-page">

      <main className="auth-card">
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="username">Username <span>*</span></label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              required
              autoFocus
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password <span>*</span></label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </div>

          <button className="auth-login-btn" type="submit">
            लॉगिन करें (Login Now)
          </button>
        </form>

        {message && <p role="status">{message}</p>}

        <Link className="auth-application-btn" to="/apply">
  आवेदन पत्र के लिए इस बटन पर क्लिक करें (Apply Now)
</Link>

<Link to="/" className="auth-back-btn">
  वापस जाएं (Back to Home)
</Link>

      </main>

    </div>
  );
}