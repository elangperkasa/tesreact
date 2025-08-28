import React, { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password });
  };

  return (
    <div className="app-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="input-field">
          <label className="input-label">Email</label>
          <input
            type="email"
            className="input-control"
            placeholder="Value"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-field">
          <label className="input-label">Password</label>
          <input
            type="password"
            className="input-control"
            placeholder="Value"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="sign-in-button">
          Sign In
        </button>

        <a href="#" className="forgot-password-link">
          Forgot password?
        </a>
      </form>
    </div>
  );
}

export default App;
