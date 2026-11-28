import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';

function MainPage() {
    const location = useLocation();

    useEffect(() => {
        console.log('Current location is ', location);
    }, [location]);

    return (
        <div className="parallax-wrapper">
            <div className="parallax__background"></div>
            <main className="parallax__content">
                <header className="header">
                    <h1>Добро пожаловать</h1>
                    <img 
                        src="/icons/logo.png"
                        alt="Логотип университета" 
                        className="header__logo" 
                        width={200} 
                        height={200} 
                    />
                    <nav className="header__nav">
                        <ul className="header__menu">
                            <li>
                                <NavLink to="/" className="glass-panel header__menu-link">
                                    Главная
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/faculties" className="glass-panel header__menu-link">
                                    Факультеты
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/news" className="glass-panel header__menu-link">
                                    Новости
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/about" className="glass-panel header__menu-link">
                                    Об институте
                                </NavLink>
                            </li>
                        </ul>
                    </nav>
                </header>

                <Outlet />

                <footer className="glass-panel footer-section">
                    <div className="footer-section__item">
                        <h3>Навигация:</h3>
                        <ul className="footer-section__nav">
                            <li><Link to="/">Главная</Link></li>
                            <li><Link to="/faculties">Факультеты</Link></li>
                            <li><Link to="/news">Новости</Link></li>
                            <li><Link to="/about">Об институте</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section__item">
                        <h3>Контакты:</h3>
                        <img src="/icons/geo.png" alt="Контакты" className="footer-section__image" width={24} height={24} />
                        <p>Адрес: г. Москва, ул. Университетская, д. 1</p>

                        <img src="/icons/phone.png" alt="Телефон" className="footer-section__image" width={24} height={24} />
                        <p>Телефон: +7 (495) 123-45-67</p>

                        <img src="/icons/mail.png" alt="Email" className="footer-section__image" width={24} height={24} />
                        <p>Email: info@university.ru</p>
                    </div>

                    <div className="footer-section__item">
                        <a href="#">
                            <img src="/icons/vk.png" alt="Vk" className="footer-section__image" width={40} height={40} />
                        </a>
                        <a href="#">
                            <img src="/icons/telegram.png" alt="Telegram" className="footer-section__image" width={40} height={40} />
                        </a>
                    </div>
                </footer>
            </main>
        </div>
    );
}

export default MainPage;
