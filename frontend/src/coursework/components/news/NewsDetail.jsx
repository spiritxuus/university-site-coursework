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
            <section className="glass-panel about-section">
                <div className="about-section__text">
                    <p>Загрузка новости...</p>
                    <Link to = "/" className="glass-panel more-link">Назад</Link>   
                </div>
            </section>
        );
    }

    if (status === 'failed') {
        return (
            <section className="glass-panel about-section">
                <div className="about-section__text">
                    <p>{error}</p>
                    <Link to = "/news" className="glass-panel more-link">Назад</Link>   
                </div>
            </section>
        );
    }

    if (!news) {
        return (
            <section className="glass-panel about-section">
                <div className="about-section__text">
                    <h2>Новость не найдена.</h2>
                    <p>Не удалось найти новость с ID {id}.</p>  
                    <Link to = "/news" className="glass-panel more-link">Назад</Link>
                </div>
                
                
            </section>
        );
    }

    return (
        <section className="glass-panel about-section">
            <div className="about-section__text">
                <h2>{news.title}</h2>
                <p>{news.date}</p>
                <p>{news.fullText}</p>
                <Link to = "/news" className="glass-panel more-link">Назад</Link>   
            </div>
            
            <img className="about-faculty-section__image" src={news.image} alt={news.title}/>
        </section>
    );
}

export default NewsDetail;