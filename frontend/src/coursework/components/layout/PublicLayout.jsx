import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

function PublicLayout() {
    const location = useLocation();

    useEffect(() => {
        const wrapper = document.querySelector('.parallax-wrapper');
        wrapper?.scrollTo({
            top: 0,
            behavior: 'auto'
        });

        console.log('Current location is ', location);
    }, [location.pathname, location.search]);

    return (
        <div className="parallax-wrapper">
            <div className="parallax__background" aria-hidden="true"/>
            <main className="parallax__content">
                <Header />

                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

export default PublicLayout;