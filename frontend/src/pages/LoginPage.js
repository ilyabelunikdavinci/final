import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as apiLogin } from '../api';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const { token } = await apiLogin(username, password);
      login(token);
      navigate('/', { replace: true });
    } catch (err) {
      console.error(err);
      setError(err.message || 'Ошибка входа');
    }
  };

  return (
    <div className="app-shell">
      <div className="login-wrapper">
        <div className="login-panel">
          <h2 className="login-title">Вход</h2>
          <p className="login-hint">
            логин: <strong>admin</strong>, пароль:{' '}
            <strong>QWE!@#ASD123</strong>
          </p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label className="form-label">Логин</label>
              <input
                type="text"
                className="form-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label className="form-label">Пароль</label>
              <input
                type="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 6 }}
            >
              Войти
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
