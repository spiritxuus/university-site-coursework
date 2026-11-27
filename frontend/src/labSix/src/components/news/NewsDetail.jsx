import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function NewsDetail(){
    const {id} = useParams();
    const [news, setNews] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        setLoading(true);
        setError('');
        setNews(null);

        axios.get('/api/news.php', {
            params: {
                id: id
            }
        }).then(response => {
            if (!response.data.ok){
                throw new Error(response.data.error);
            }
            setNews(response.data.news);
        }).catch(requestError => {
            const message = requestError.response?.data?.error
                || requestError.message
                || "Не удалось загрузить новость";
            setError(message);
        }).finally(() => {
            setLoading(false);
        })
    }, [id]);

    if (loading) {
        return (
            <>
                <Link to="/">Назад</Link>
                <p>Загрузка новости...</p>
            </>
        );
    }

    if (error) {
        return (
            <section>
                <Link to="/">Назад</Link>
                <p>{error}</p>
            </section>
        );
    }

    if (!news) {
        return (
            <section className="news-detail">
                <p>Новость не найдена.</p>
                <Link to="/">Назад</Link>
            </section>
        );
    }

    return (
        <article className="news-card">
            <h2>{news.title}</h2>
            <p>{news.date}</p>
            <img src={news.image} alt={news.title} width={400} height={300}/>
            <p>{news.fullText}</p>
            <Link to="/">Назад</Link>
        </article>
    );
}

export default NewsDetail;