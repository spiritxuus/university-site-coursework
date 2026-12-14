import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout.jsx';
import HomePage from './components/pages/HomePage.jsx';
import AboutPage from './components/pages/AboutPage.jsx';
import FacultiesPage from './components/pages/FacultiesPage.jsx';
import NewsPage from './components/pages/NewsPage.jsx';
import NewsDetailPage from './components/pages/NewsDetailPage.jsx';
import NotFoundPage from './components/pages/NotFoundPage.jsx';

function App() {
     return (
        <BrowserRouter basename="/index.html">
            <Routes>
                <Route path="/" element={<PublicLayout />}>
                    <Route
                        index
                        element={<HomePage />}
                    />

                    <Route
                        path="about"
                        element={<AboutPage />}
                    />

                    <Route
                        path="faculties"
                        element={<FacultiesPage />}
                    />

                    <Route
                        path="news"
                        element={<NewsPage />}
                    />

                    <Route
                        path="news/:id"
                        element={<NewsDetailPage />}
                    />

                    <Route
                        path="*"
                        element={<NotFoundPage />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;