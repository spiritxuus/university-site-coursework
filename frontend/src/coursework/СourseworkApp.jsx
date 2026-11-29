import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { newsLoadingStarted, newsRecieved, newsLoadingFailed } from './features/news/newsSlice.js';
import { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import axios from 'axios';
import NewsList from './components/news/NewsList.jsx';
import NewsDetail from './components/news/NewsDetail.jsx';
import PublicLayout from './components/layout/PublicLayout.jsx';
import PagePlaceholder from './components/pages/PagePlaceHolder.jsx';
import HomePage from './components/pages/HomePage.jsx'
import AboutPage from './components/pages/AboutPage.jsx'
import NotFoundPage from './components/pages/NotFoundPage.jsx';
import FacultiesPage from './components/pages/FacultiesPage.jsx';

function App() {
    const dispatch = useDispatch();

    useEffect(() => {
        const controller = new AbortController();

        dispatch(newsLoadingStarted());

        axios.get('/api/news.php', {
            signal: controller.signal
        }).then(response => {
            if (!response.data.ok || !Array.isArray(response.data.news)){
                throw new Error(response.data.error || 'Server gave incorrect news list');
            }

            dispatch(newsRecieved(response.data.news));
        }).catch(requestError => {
            if (axios.isCancel(requestError)){
                return;
            }

            const message = requestError.response?.data?.error || requestError.message || 'Failed while loading news';
            dispatch(newsLoadingFailed(message));
        });

        return () => { controller.abort(); };
    }, [dispatch]);

    return (
        <BrowserRouter basename='/index.html'>
            <Routes>
                <Route path = "/" element = {<PublicLayout />}>
                    <Route 
                        index
                        element = {<HomePage />}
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
                        element={<NewsList />}
                    />

                    <Route
                        path="news/:id"
                        element={<NewsDetail />}
                    />

                    <Route
                        path="*"
                        element={<NotFoundPage />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App;