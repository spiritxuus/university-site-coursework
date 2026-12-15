import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { setAuthData, selectCsrfToken } from '../../../features/auth/authSlice.js';


function getCurrentDateTime() {
    const date = new Date();
    date.setMinutes(
        date.getMinutes() - date.getTimezoneOffset()
    );

    return date.toISOString().slice(0, 16);
}

function formatDateForInput(value) {
    if (!value) {
        return getCurrentDateTime();
    }

    const date = value.replace(' ', 'T');
    if (date.length === 10) {
        return date + 'T00:00';
    }

    return date.slice(0, 16);
}


function AdminNewsFormPage() {
    const { id } = useParams();
    const isEditing = Boolean(id);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const csrfToken = useSelector(selectCsrfToken);
    const [form, setForm] = useState({
        title: '',
        published_at: getCurrentDateTime(),
        image_path: '',
        short_text: '',
        full_text: ''
    });
    const [imageFile, setImageFile] = useState(null);
    const [loading, setLoading] = useState(isEditing);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!isEditing) {
            return;
        }

        axios.get('/api/admin/news.php', {
            params: {
                id: id
            }
        })
            .then(response => {
                if (!response.data ||
                    response.data.ok !== true ||
                    !response.data.news
                ) {
                    throw new Error('Invalid news response');
                }

                const news = response.data.news;

                setForm({
                    title: news.title,
                    published_at: formatDateForInput(news.published_at),
                    image_path: news.image,
                    short_text: news.short_text,
                    full_text: news.full_text
                });
            })
            .catch(error => {
                if (error.response && error.response.status === 401) {
                    dispatch(setAuthData({
                        authenticated: false,
                        username: null,
                        csrfToken: null
                    }));

                    navigate('/admin/login', { replace: true });
                } else if (error.response && error.response.data && error.response.data.error) {
                    setError(error.response.data.error);
                } else {
                    setError('Не удалось загрузить новость.');
                }
            })
            .finally(() => {
                setLoading(false);
            });

    }, [id, isEditing, dispatch, navigate]);

    function handleChange(event) {
        const { name, value } = event.target;
        setForm(previousForm => ({
            ...previousForm,
            [name]: value
        }));
    }

    function handleImageChange(event) {
        const file = event.target.files[0];
        setImageFile(file || null);
    }

    function handleSubmit(event) {
        event.preventDefault();

        setError('');
        setSaving(true);

        const formData = new FormData();
        formData.append(
            'action',
            isEditing ? 'update' : 'create'
        );

        if (isEditing) {
            formData.append('id', id);
        }

        formData.append('title', form.title);
        formData.append('published_at', form.published_at);
        formData.append('image_path', form.image_path);
        formData.append('short_text', form.short_text);
        formData.append('full_text', form.full_text);

        if (imageFile) {
            formData.append('image_file', imageFile);
        }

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
                navigate('/admin');
            })
            .catch(error => {
                if (error.response && error.response.status === 401) {
                    dispatch(setAuthData({
                        authenticated: false,
                        username: null,
                        csrfToken: null
                    }));

                    navigate('/admin/login', { replace: true });
                } else if (error.response && error.response.data && error.response.data.error) {
                    setError(error.response.data.error);
                } else {
                    setError('Не удалось сохранить новость.');
                }
            })
            .finally(() => {
                setSaving(false);
            });
    }

    if (loading) {
        return <div className="admin-loading">
            Загрузка новости...
        </div>;
    }

    return (
        <main className="admin-page">
            <section className="admin-card admin-form-card">
                <h1 className="admin-title">
                    {isEditing
                        ? 'Редактирование новости'
                        : 'Добавление новости'}
                </h1>

                {error && (
                    <p className="admin-error">
                        {error}
                    </p>
                )}

                <form
                    className="admin-form"
                    onSubmit={handleSubmit}
                >
                    <label className="admin-form__label">
                        Заголовок
                        <input
                            className="admin-form__input"
                            type="text"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label className="admin-form__label">
                        Дата публикации
                        <input
                            className="admin-form__input"
                            type="datetime-local"
                            name="published_at"
                            value={form.published_at}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label className="admin-form__label">
                        Путь к существующему изображению
                        <input
                            className="admin-form__input"
                            type="text"
                            name="image_path"
                            placeholder="/img/frog.jpg"
                            value={form.image_path}
                            onChange={handleChange}
                        />
                    </label>

                    <label className="admin-form__label">
                        Или загрузить новое изображение
                        <input
                            className="admin-form__input"
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/gif"
                            onChange={handleImageChange}
                        />
                    </label>

                    {imageFile && (
                        <p className="admin-description">
                            Выбран файл: {imageFile.name}
                        </p>
                    )}

                    {form.image_path && (
                        <div className="admin-image-preview">
                            Текущее изображение:
                            <img
                                src={form.image_path}
                                alt="Изображение новости"
                            />
                        </div>
                    )}

                    <label className="admin-form__label">
                        Краткое описание
                        <textarea
                            className="admin-form__textarea"
                            name="short_text"
                            value={form.short_text}
                            onChange={handleChange}
                            rows="3"
                            required
                        />
                    </label>

                    <label className="admin-form__label">
                        Полный текст новости
                        <textarea
                            className="admin-form__textarea"
                            name="full_text"
                            value={form.full_text}
                            onChange={handleChange}
                            rows="9"
                            required
                        />
                    </label>

                    <div className="admin-form__actions">
                        <button
                            className="admin-button"
                            type="submit"
                            disabled={saving || !csrfToken}
                        >
                            {saving
                                ? 'Сохранение...'
                                : 'Сохранить'}
                        </button>

                        <Link
                            className="admin-button admin-button--secondary"
                            to="/admin"
                        >
                            Отмена
                        </Link>
                    </div>
                </form>
            </section>
        </main>
    );
}

export default AdminNewsFormPage;
