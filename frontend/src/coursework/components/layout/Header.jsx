import { NavLink } from 'react-router-dom';

function Header() {
    return (
        <header className="header">
            <h1>Добро пожаловать</h1>

            <img
                src="/icons/logo.png"
                alt="Логотип"
                className="header__logo"
                width={200}
                height={200}
            />

            <nav className="header__nav">
                <ul className="header__menu">
                    <li>
                        <NavLink to="/" end className={({ isActive }) => `glass-panel header__menu-link${isActive ? ' is-active' : ''}`}>
                            Главная
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/faculties" className={({ isActive }) => `glass-panel header__menu-link${isActive ? ' is-active' : ''}`}>
                            Факультеты
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/news" className={({ isActive }) => `glass-panel header__menu-link${isActive ? ' is-active' : ''}`}>
                            Новости
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/about" className={({ isActive }) => `glass-panel header__menu-link${isActive ? ' is-active' : ''}`}>
                            Об институте
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
