import { Link } from 'react-router-dom';
import { faculties } from '../../data/faculties.js';
import FeaturedNewsSlider from '../news/FeaturedNewsSlider.jsx';


function HomePage(){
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
                <FeaturedNewsSlider />
                <Link to="/news" className="glass-panel more-link">
                    Все новости
                </Link>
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