import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import PublicLayout from './components/layout/PublicLayout.jsx';
import HomePage from './components/pages/HomePage.jsx';
import AboutPage from './components/pages/AboutPage.jsx';
import FacultiesPage from './components/pages/FacultiesPage.jsx';
import NewsPage from './components/pages/NewsPage.jsx';
import NewsDetailPage from './components/pages/NewsDetailPage.jsx';
import NotFoundPage from './components/pages/NotFoundPage.jsx';
import { setAuthData, setAuthChecked, selectAuthChecked } from './features/auth/authSlice.js';
import AdminRoute from './components/admin/AdminRoute.jsx';
import AdminLoginPage from './components/pages/admin/AdminLoginPage.jsx';
import AdminDashboardPage from './components/pages/admin/AdminDashboardPage.jsx';
import AdminNewsFormPage from './components/pages/admin/AdminNewsFormPage.jsx';

function App() {
    const dispatch = useDispatch();
    const authChecked = useSelector(selectAuthChecked);
    const requestStarted = useRef(false);

    useEffect(() => {
        if (requestStarted.current) {
            return;
        }

        requestStarted.current = true;

        axios.get('/api/admin/auth.php')
            .then(response => {
                const data = response.data;
                if (!data ||
                    typeof data !== 'object' ||
                    typeof data.authenticated !== 'boolean' ||
                    typeof data.csrfToken !== 'string'
                ) {
                    throw new Error('Invalid authorization response');
                }

                dispatch(setAuthData({
                    authenticated: data.authenticated,
                    username: data.username,
                    csrfToken: data.csrfToken
                }));
            })
            .catch(error => {
                console.error('Ошибка проверки авторизации:', error);

                dispatch(setAuthData({
                    authenticated: false,
                    username: null,
                    csrfToken: null
                }));
            })
            .finally(() => {
                dispatch(setAuthChecked(true));
            });

    }, [dispatch]);

    if (!authChecked) {
        return <div className="admin-loading">
            Проверка авторизации...
        </div>;
    }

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

                <Route
                    path="/admin/login"
                    element={<AdminLoginPage />}
                />

                <Route path="/admin" element={<AdminRoute />}>
                    <Route
                        index
                        element={<AdminDashboardPage />}
                    />

                    <Route
                        path="news/new"
                        element={<AdminNewsFormPage />}
                    />

                    <Route
                        path="news/:id/edit"
                        element={<AdminNewsFormPage />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;