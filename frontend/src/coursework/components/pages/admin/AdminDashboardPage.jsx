import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { setAuthData, selectUsername, selectCsrfToken } from '../../../features/auth/authSlice.js';

function AdminDashboardPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const username = useSelector(selectUsername);
    const csrfToken = useSelector(selectCsrfToken);
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState('');

        useEffect(() => {
        axios.get('/api/admin/news.php')
            .then(response => {
                const data = response.data;
                if (!data ||
                    data.ok !== true ||
                    !Array.isArray(data.news)
                ) {
                    throw new Error('Invalid news response');
                }

                setNews(data.news);
            })
            .catch(error => {
                if (error.response && error.response.status === 401) {
                    dispatch(setAuthData({
                        authenticated: false,
                        username: null,
                        csrfToken: null
                    }));

                    navigate('/admin/login', { replace: true });
                } else {
                    setError('Не удалось загрузить новости.');
                }
            })
            .finally(() => {
                setLoading(false);
            });
    }, [dispatch, navigate]);

    function handleDelete(id) {
        const confirmed = window.confirm('Вы действительно хотите удалить эту новость?');
        if (!confirmed) {
            return;
        }

        setError('');
        setDeletingId(id);

        const formData = new FormData();
        formData.append('action', 'delete');
        formData.append('id', id);

        axios.post(
            '/api/admin/news.php',
            formData,
            {
                headers: {
                    'X-CSRF-Token': csrfToken
                }
            }
        )
            .then(() => {
                setNews(previousNews => previousNews.filter(item => item.id !== id));
            })
            .catch(error => {
                if (error.response && error.response.status === 401) {
                    dispatch(setAuthData({
                        authenticated: false,
                        username: null,
                        csrfToken: null
                    }));

                    navigate('/admin/login', { replace: true });
                } else if (error.response &&
                    error.response.data &&
                    error.response.data.error) {
                    setError(error.response.data.error);
                } else {
                    setError('Не удалось удалить новость.');
                }
            })
            .finally(() => {
                setDeletingId(null);
            });
    }

    function handleLogout() {
        const formData = new FormData();
        formData.append('action', 'logout');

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
            .catch(() => {
                setError('Не удалось выполнить выход.');
            });
    }

    if (loading) {
        return <div className="admin-loading">
            Загрузка новостей...
        </div>;
    }

    return (
        <main className="admin-page">
            <section className="admin-card admin-news-panel">
                <div className="admin-panel__header">
                    <div>
                        <h1 className="admin-title">
                            Управление новостями
                        </h1>

                        <p className="admin-description">
                            Администратор: {username}
                        </p>
                    </div>

                    <button
                        className="admin-button admin-button--secondary"
                        onClick={handleLogout}
                    >
                        Выйти
                    </button>
                </div>

                <Link
                    className="admin-button admin-create-button"
                    to="/admin/news/new"
                >
                    Добавить новость
                </Link>

                {error && (
                    <p className="admin-error">
                        {error}
                    </p>
                )}

                {news.length === 0 ? (
                    <p className="admin-empty">
                        Новостей пока нет.
                    </p>

                ) : (

                    <div className="admin-news-list">
                        {news.map(item => (
                            <article
                                className="admin-news-item"
                                key={item.id}
                            >
                                <img
                                    className="admin-news-item__image"
                                    src={item.image}
                                    alt=""
                                />
                                <div className="admin-news-item__content">
                                    <h2>{item.title}</h2>
                                    <p className="admin-news-item__date">
                                        {item.published_at}
                                    </p>
                                    <p>
                                        {item.short_text}
                                    </p>
                                    <div className="admin-news-item__actions">
                                        <Link
                                            className="admin-button admin-button--small"
                                            to={`/admin/news/${item.id}/edit`}
                                        >
                                            Редактировать
                                        </Link>

                                        <button
                                            className="admin-button admin-button--delete admin-button--small"
                                            onClick={() => handleDelete(item.id)}
                                            disabled={deletingId === item.id}
                                        >
                                            {deletingId === item.id
                                                ? 'Удаление...'
                                                : 'Удалить'}
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

export default AdminDashboardPage;