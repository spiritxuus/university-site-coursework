import { Link } from 'react-router-dom';

function NewsItem({news}){

    return (
        <article className="news-card">
            <h2>{news.title}</h2>
            <p>{news.date}</p>
            <img className="news-card__image" src={news.image} alt={news.title}/>
            <p>{news.shortText}</p>
            <Link to = {`/news/${news.id}`}>Подробнее</Link>
        </article>
    )
}

export default NewsItem;