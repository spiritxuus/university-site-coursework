import { Link } from 'react-router-dom';


function NewsItem({news}){
    return (
        <section className="glass-panel about-section">
            <div className="about-section__text">
                <h2>{news.title}</h2>
                <p>{news.date}</p>
                <p>{news.shortText}</p>
                <Link to = {`/news/${news.id}`} className="glass-panel more-link">Подробнее</Link>   
            </div>
            
            <img className="about-faculty-section__image" src={news.image} alt={news.title}/>
        </section>
    )
}

export default NewsItem;