import NewsItem from "./NewsItem"

function NewsList({news, setNews}){

    const printNewsItems = () => {
        return news.map((newsI) => {
            return <NewsItem 
            key={newsI.id}
            news={newsI} 
            setNews={setNews} />
        })
    }

    return(
        <div className="news-list">
           {printNewsItems()}
        </div>
    )
}

export default NewsList