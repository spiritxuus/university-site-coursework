function NewsItem({news, setNews}){

    return (
        <article className="news-card">
            <h2>{news.title}</h2>
            <p>{news.date}</p>
            <img className="news-card__image" src={news.image} alt={news.title}/>
            <p>{news.shortText}</p>
            <button onClick={() => setNews(news)} >Подробнее</button>
        </article>
    )
}

export default NewsItem