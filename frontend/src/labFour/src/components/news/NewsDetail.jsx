function NewsDetail({news, setNews}){
    return (
        <article className="news-card">
            <h2>{news.title}</h2>
            <p>{news.date}</p>
            <img src={news.image} alt={news.title} width={400} height={300}/>
            <p>{news.fullText}</p>
            <button onClick={() => {setNews(false)}} >Назад</button>
        </article>
    )
}

export default NewsDetail