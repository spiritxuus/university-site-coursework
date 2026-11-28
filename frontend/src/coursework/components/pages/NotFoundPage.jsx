import { Link, useNavigate } from 'react-router-dom';


function NotFoundPage() {
    const navigate = useNavigate()

    return (
        <section className="glass-panel about-section">
                <div className="about-section__text">
                    <h2>404 ERROR - PAGE NOT FOUND.</h2>
                    <Link to = "/" className="glass-panel more-link">Назад</Link>
                    <button type = "button" onClick = {() => navigate('/')} className="glass-panel more-link">Назад</button>
                 </div>           
        </section>
    );
}

export default NotFoundPage;