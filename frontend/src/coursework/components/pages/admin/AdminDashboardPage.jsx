import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { setAuthData, selectUsername, selectCsrfToken } from '../../../features/auth/authSlice.js';

function AdminDashboardPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const username = useSelector(selectUsername);
    const csrfToken = useSelector(selectCsrfToken);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    function handleLogout() {
        setError('');
        setLoading(true);

        axios.post(
            '/api/admin/auth.php',
            {
                action: 'logout'
            },
            {
                headers: {
                    'X-CSRF-Token': csrfToken
                }
            }
        )
            .then(response => {
                dispatch(setAuthData(response.data));
                navigate('/admin/login', { replace: true });
            })
            .catch(error => {
                if (error.response && error.response.data && error.response.data.error) {
                    setError(error.response.data.error);
                } else {
                    setError('Не удалось выйти из аккаунта.');
                }
            })
            .finally(() => {
                setLoading(false);
            });
    }


    return (
        <main className="admin-page">
            <section className="admin-card admin-dashboard">
                <h1 className="admin-title">
                    Панель администратора
                </h1>

                <p className="admin-description">
                    Добро пожаловать, {username}!
                </p>
                <p>
                    Здесь будет размещено управление новостями
                    института.
                </p>

                {error && (
                    <p className="admin-error">
                        {error}
                    </p>
                )}

                <button
                    className="admin-button"
                    onClick={handleLogout}
                    disabled={loading}
                >
                    {loading ? 'Выход...' : 'Выйти из аккаунта'}
                </button>
            </section>
        </main>
    );
}

export default AdminDashboardPage;