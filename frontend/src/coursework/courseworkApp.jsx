import {useEffect, useState} from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainPage from './components/layout/MainPage.jsx';
import NewsList from './components/news/NewsList.jsx';
import NewsDetail from './components/news/NewsDetail.jsx';
import NotFoundPage from './components/pages/NotFoundPage.jsx';
import './components/news/news.css'
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { newsLoadingStarted, newsRecieved, newsLoadingFailed } from './features/news/newsSlice.js';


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

        return () => { controller.abort; };
    }, [dispatch]);

    return (
        <BrowserRouter basename='/indexLabSeven.html'>
            <Routes>
                <Route path = "/" element = {<MainPage />}>
                    <Route 
                        index
                        element = {<NewsList />}
                    />

                    <Route
                        path = "news/:id"
                        element = {<NewsDetail />}
                    />

                    <Route 
                        path = "*"
                        element = {<NotFoundPage />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    )

}

export default App;