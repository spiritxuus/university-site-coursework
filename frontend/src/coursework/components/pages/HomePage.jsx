import { Link } from 'react-router-dom';
import { faculties } from '../../data/faculties.js';


function HomePage(){
    const previewNews = [
        {
            id: 1,
            title: 'День открытых дверей',
            shortText: 'Приглашаем будущих студентов познакомиться с институтом...'
        },
        {
            id: 2,
            title: 'Новые исследования',
            shortText: 'Наши лаборатории представили новый проект...'
        },
        {
            id: 3,
            title: 'Студенческий фестиваль',
            shortText: 'Приходите на фестиваль науки и технологий...'
        }
    ];

    return(
        <div className="home-page">
            <section className="glass-panel about-section">
                <div className="about-section__text">
                    <h2>Добро пожаловать в ИБТ «Бореалис»</h2>
                    <p>
                        Современный институт, где биосферные технологии
                        становятся реальностью.
                    </p>
                    <Link to="/about" className="glass-panel more-link" >
                        Об институте
                    </Link>
                </div>
                <img src="/img/university.jpg" alt="Здание института" className="about-section__image" />
            </section>

            <section className="glass-panel news-section">
                <h2>Новости института:</h2>
                <div className="news-slider">
                    <div className="news-slider__track">
                        {previewNews.map(news => (
                            <article className="news-card" key={news.id}>
                                <h3>{news.title}</h3>
                                <p>{news.shortText}</p>
                                <Link to="/news" className="glass-panel more-link"> Читать далее </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </section>


            <section className="glass-panel faculty-section">
                <h2>Факультеты:</h2>
                <div className="faculty-grid">
                    {faculties.map(faculty => (
                        <Link to = "/faculties" className = "glass-panel faculty-card" key = {faculty.id}>
                            <img src={faculty.image} alt={faculty.imageAlt} className="faculty-card__image" />
                            <h3>{faculty.title}</h3>
                            <p>{faculty.shortDescription}</p>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    )
}

export default HomePage;