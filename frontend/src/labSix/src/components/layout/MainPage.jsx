import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

function MainPage(){
    const location = useLocation()

    useEffect(() => {
        console.log('Current location is ', location)
    }, [location]);

    return (
        <div>
            <header>
                <h1>Новости</h1>

                <nav>
                    <Link to = '/'>Главная</Link> | <Link to='/test-404'>Тест 404</Link>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default MainPage;