import NewsItem from "./NewsItem.jsx"
import { useSelector } from 'react-redux';
import { selectNewsItems, selectNewsStatus, selectNewsError } from '../../features/news/newsSlice.js';


function NewsList(){
    const news = useSelector(selectNewsItems);
    const status = useSelector(selectNewsStatus);
    const error = useSelector(selectNewsError);

    if (status === 'idle' || status === 'loading'){
        return <p>Загрузка новостей...</p>;
    }

    if (status === 'failed') {
        return <p>{error}</p>;
    }

    if (news.length === 0) {
        return <p>Новостей пока нет.</p>;
    }
    
    return (
        <>
            {news.map(newsItem => (
                <NewsItem
                    key={newsItem.id}
                    news={newsItem}
                />
            ))}
        </>
    );
}

export default NewsList;