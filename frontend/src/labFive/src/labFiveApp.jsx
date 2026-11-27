import {useState} from 'react'
import NewsList from "./components/news/NewsList"
import './components/news/news.css'
import NewsDetail from './components/news/NewsDetail'

function App() {
    const [selectedNewsId, setSelectedNewsId] = useState(null)
    console.log("LAB FIVE APP IS RUNNING");

    return (
        <main>
            {selectedNewsId === null
                ? <NewsList onSelectNews={setSelectedNewsId} />
                : <NewsDetail 
                newsId={selectedNewsId} 
                onBack={() => setSelectedNewsId(null)}
                />
            }
        </main>
    )

}

export default App