import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { setCurrentNews, clearCurrentNews, selectCurrentNews } from '../../features/news/newsSlice.js';


function NewsDetailPage() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const news = useSelector(selectCurrentNews);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');


    useEffect(() => {
        dispatch(clearCurrentNews());
        setLoading(true);
        setError('');

        axios.get('/api/news.php', {
            params: {
                id: id
            }
        })
            .then(response => {
                if (!response.data.ok) {
                    throw new Error(response.data.error);
                }

                dispatch(setCurrentNews(response.data.news));
            })
            .catch(requestError => {
                const message = requestError.response?.data?.error
                    || requestError.message
                    || 'Не удалось загрузить новость';

                setError(message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id, dispatch]);

    const currentNews = news && String(news.id) === id ? news : null;

    if (loading) {
        return (
            <section className="news-detail-page">
                <p>Загрузка новости...</p>
            </section>
        );

    }

    if (error) {
        return (
            <section className="glass-panel news-detail-page">
                <h2>Не удалось загрузить новость</h2>
                <p>{error}</p>
                <Link
                    to="/news"
                    className="glass-panel more-link"
                >
                    Вернуться к новостям
                </Link>

            </section>
        );

    }

    if (!currentNews) {
        return (
            <section className="glass-panel news-detail-page">
                <h2>Новость не найдена</h2>
                <Link
                    to="/news"
                    className="glass-panel more-link"
                >
                    Вернуться к новостям
                </Link>

            </section>
        );

    }


    return (
        <article className="glass-panel news-detail-page">
            <Link
                to="/news"
                className="news-detail-page__back"
            >
                ← Все новости
            </Link>
            <h2>{currentNews.title}</h2>
            <p>{currentNews.date}</p>
            <img
                src={currentNews.image}
                alt={currentNews.title}
                className="news-detail-page__image"
            />
            <p className="news-detail-page__text">
                {currentNews.fullText}
            </p>
        </article>
    );
}

export default NewsDetailPage;
