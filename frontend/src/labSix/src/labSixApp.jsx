import {useState} from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainPage from './components/layout/MainPage.jsx';
import NewsList from './components/news/NewsList.jsx';
import NewsDetail from './components/news/NewsDetail.jsx';
import NotFoundPage from './components/pages/NotFoundPage.jsx';
import './components/news/news.css'


function App() {
    const [selectedNewsId, setSelectedNewsId] = useState(null)
    console.log("LAB SIX APP IS RUNNING");

    return (
        <BrowserRouter basename='/indexLabSix.html'>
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