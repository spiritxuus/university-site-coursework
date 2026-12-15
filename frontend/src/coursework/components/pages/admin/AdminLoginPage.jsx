import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { setAuthData, selectAuthenticated, selectCsrfToken } from '../../../features/auth/authSlice.js';

function AdminLoginPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const authenticated = useSelector(selectAuthenticated);
    const csrfToken = useSelector(selectCsrfToken);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    if (authenticated) {
        return <Navigate to="/admin" replace />;
    }

    function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setLoading(true);

        axios.post(
            '/api/admin/auth.php',
            {
                action: 'login',
                username: username,
                password: password
            },
            {
                headers: {
                    'X-CSRF-Token': csrfToken
                }
            }
        )
            .then(response => {
                dispatch(setAuthData(response.data));
                navigate('/admin', { replace: true });
            })
            .catch(error => {
                if (error.response && error.response.data && error.response.data.error) {
                    setError(error.response.data.error);
                } else {
                    setError('Не удалось выполнить вход. Проверьте соединение с сервером.');
                }
            })
            .finally(() => {
                setLoading(false);
            });
    }

    return (
        <main className="admin-page">
            <section className="admin-card">
                <h1 className="admin-title">
                    Панель администратора
                </h1>

                <p className="admin-description">
                    Войдите, чтобы управлять новостями института.
                </p>

                <form className="admin-form" onSubmit={handleSubmit}>
                    <label className="admin-form__label">
                        Логин
                        <input
                            className="admin-form__input"
                            type="text"
                            value={username}
                            onChange={event => setUsername(event.target.value)}
                            required
                        />
                    </label>

                    <label className="admin-form__label">
                        Пароль
                        <input
                            className="admin-form__input"
                            type="password"
                            value={password}
                            onChange={event => setPassword(event.target.value)}
                            required
                        />
                    </label>

                    {error && (
                        <p className="admin-error">
                            {error}
                        </p>
                    )}

                    {!csrfToken && (
                        <p className="admin-error">
                            Не удалось получить защитный токен.
                            Обновите страницу и попробуйте снова.
                        </p>
                    )}

                    <button
                        className="admin-button"
                        type="submit"
                        disabled={loading || !csrfToken}
                    >
                        {loading ? 'Выполняется вход...' : 'Войти'}
                    </button>
                </form>
            </section>
        </main>
    );
}

export default AdminLoginPage;