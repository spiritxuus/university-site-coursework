import NewsItem from "./NewsItem"
import { useEffect, useState } from 'react';
import axios from 'axios';

function NewsList({onSelectNews}){
    const [news, setNews] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        axios.get('/api/news.php')
        .then(response => {
            if (!response.data.ok) {
                throw new Error(response.data.error);
            }
            setNews(response.data.news);
        }).catch(requestError => {
            const message = requestError.response?.data?.error
                || requestError.message
                || "Не удалось загрузить новости.";
            setError(message);
        }).finally(() => {
            setLoading(false);
        });
    }, []);

    if (loading){
        return <p>Загрузка новостей...</p>;
    }

    if (error) {
    return <p>{error}</p>;
    }

    if (news.length === 0) {
    return <p>Новостей пока нет.</p>;
    }

    const printNewsItems = () => {
        return news.map(newsItem => (
        <NewsItem
            key={newsItem.id}
            news={newsItem}
            onSelectNews={onSelectNews}
        />
    ))
    }
    

    return(
        <div className="news-list">
           {printNewsItems()}
        </div>
    )
}

export default NewsList