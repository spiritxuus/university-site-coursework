
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="glass-panel footer-section">
            <div className="footer-section__item">
                <h3>Навигация:</h3>
                <ul className="footer-section__nav">
                    <li>
                        <Link to="/">Главная</Link>
                    </li>

                    <li>
                        <Link to="/faculties">Факультеты</Link>
                    </li>

                    <li>
                        <Link to="/news">Новости</Link>
                    </li>

                    <li>
                        <Link to="/about">Об институте</Link>
                    </li>
                </ul>
            </div>


            <div className="footer-section__item">
                <h3>Контакты:</h3>

                <div className="footer-section__contact">
                    <img
                        src="/icons/geo.png"
                        alt=""
                        className="footer-section__image"
                        width={24}
                        height={24}
                    />

                    <p>Адрес: г. Москва, ул. Университетская, д. 1</p>
                </div>

                <div className="footer-section__contact">
                    <img
                        src="/icons/phone.png"
                        alt=""
                        className="footer-section__image"
                        width={24}
                        height={24}
                    />

                    <p>Телефон: +7 (495) 123-45-67</p>
                </div>

                <div className="footer-section__contact">
                    <img
                        src="/icons/mail.png"
                        alt=""
                        className="footer-section__image"
                        width={24}
                        height={24}
                    />

                    <p>Email: info@university.ru</p>
                </div>
            </div>


            <div className="footer-section__item footer-section__social">
                <a href="#" aria-label="ВКонтакте">
                    <img
                        src="/icons/vk.png"
                        alt=""
                        className="footer-section__image"
                        width={40}
                        height={40}
                    />
                </a>

                <a href="#" aria-label="Telegram">
                    <img
                        src="/icons/telegram.png"
                        alt=""
                        className="footer-section__image"
                        width={40}
                        height={40}
                    />
                </a>
            </div>
        </footer>
    );
}

export default Footer;
