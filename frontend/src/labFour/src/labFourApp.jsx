import {useState} from 'react'
import NewsList from "./components/news/NewsList"
import './components/news/news.css'
import NewsDetail from './components/news/NewsDetail'
import frogImage from './img/frog.jpg'

function App() {
    const news=[
        {
            id: 1,
            title: 'Новость 1',
            date: '2020-01-20',
            image: frogImage,
            shortText: 'Короткая сводка новости 1',
            fullText: 'Полный текст новости 1'
        },
        {
            id: 2,
            title: 'Новость 2',
            date: '2022-01-20',
            image: frogImage,
            shortText: 'Короткая сводка новости 2',
            fullText: 'Полный текст новости 2'
        },
        {
            id: 3,
            title: 'Новость 3',
            date: '2023-01-20',
            image: frogImage,
            shortText: 'Короткая сводка новости 3',
            fullText: 'Полный текст новости 3'
        }
    ]
    const [selectedNews, setSelectedNews] = useState(false)
    console.log("LAB FOUR APP IS RUNNING");
    console.log("FROG IMAGE:", frogImage);


    return (
        <main>
            {selectedNews === false
                ? <NewsList news={news} setNews={setSelectedNews} />
                : <NewsDetail news={selectedNews} setNews={setSelectedNews}/>
            }
        </main>
    )

}

export default App