import { useEffect, useState } from 'react';
import axios from 'axios';

function NewsDetail({newsId, onBack}){
    const [news, setNews] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        setLoading(true);
        setError('');
        setNews(null);

        axios.get('api/news.php', {
            params: {
                id: newsId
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
    }, [newsId]);

    if (loading) {
        return (
            <>
                <button onClick={onBack}>Назад</button>
                <p>Загрузка новости...</p>
            </>
        );
    }

    if (error) {
        return (
            <>
                <button onClick={onBack}>Назад</button>
                <p>{error}</p>
            </>
        );
    }

    if (!news) {
        return <p>Новость не найдена.</p>;
    }

    return (
        <article className="news-card">
            <h2>{news.title}</h2>
            <p>{news.date}</p>
            <img src={news.image} alt={news.title} width={400} height={300}/>
            <p>{news.fullText}</p>
            <button onClick={onBack}>Назад</button>
        </article>
    )
}

export default NewsDetail