import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { selectNewsItems, selectNewsStatus, selectNewsError } from '../../features/news/newsSlice.js';


function NewsDetail(){
    const {id} = useParams();
    const newsItems = useSelector(selectNewsItems);
    const status = useSelector(selectNewsStatus);
    const error = useSelector(selectNewsError);

    const news = newsItems.find( item => String(item.id) === id );

    if (status === 'idle' || status === 'loading') {
        return (
            <>
                <Link to="/">Назад</Link>
                <p>Загрузка новости...</p>
            </>
        );
    }

    if (status === 'failed') {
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
                <h2>Новость не найдена.</h2>
                <p>Не удалось найти новость с ID {id}.</p>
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