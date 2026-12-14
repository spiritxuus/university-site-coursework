import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import NewsItem from '../news/NewsItem.jsx';
import { setNewsList, selectNewsList, selectNewsPagination } from '../../features/news/newsSlice.js';

function NewsPage() {
    const dispatch = useDispatch();
    const [searchParams, setSearchParams] = useSearchParams();
    const pageValue = Number(searchParams.get('page') || 1);
    const page = Number.isInteger(pageValue) && pageValue > 0 ? pageValue : 1;
    const news = useSelector(selectNewsList);
    const pagination = useSelector(selectNewsPagination);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        setLoading(true);
        setError('');

        axios.get('/api/news.php', {
            params: {
                page: page
            }
        })
            .then(response => {
                if (!response.data.ok) {
                    throw new Error(response.data.error);
                }

                dispatch(setNewsList({
                    news: response.data.news,
                    pagination: response.data.pagination
                }));
            })
            .catch(requestError => {
                const message = requestError.response?.data?.error
                    || requestError.message
                    || 'Не удалось загрузить новости';
                setError(message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [page, dispatch]);

    const changePage = (nextPage) => {
        const nextParams = new URLSearchParams(searchParams);
        if (nextPage === 1) {
            nextParams.delete('page');
        } else {
            nextParams.set('page', String(nextPage));
        }
        setSearchParams(nextParams);

    };

    if (loading) {
        return (
            <section className="news-page">
                <h2>Новости института</h2>
                <p>Загрузка новостей...</p>
            </section>
        );
    }

    if (error) {
        return (
            <section className="news-page">
                <h2>Новости института</h2>
                <p>{error}</p>
                <button onClick={() => changePage(1)}>
                    Вернуться к первой странице
                </button>
            </section>
        );
    }


    return (
        <section className="news-page">
            <h2 className="news-page__heading">
                Новости института
            </h2>
            
            {news.length === 0 ? (
                <p>Новостей пока нет.</p>
            ) : (
                <div className="news-page__grid">
                    {news.map(newsItem => (
                        <NewsItem
                            key={newsItem.id}
                            news={newsItem}
                        />
                    ))}
                </div>
            )}

            {pagination.totalPages > 1 && (
                <nav
                    className="news-pagination"
                    aria-label="Постраничная навигация"
                >
                    <button
                        type="button"
                        disabled={page <= 1}
                        onClick={() => changePage(page - 1)}
                    >
                        Назад
                    </button>
                    {Array.from(
                        { length: pagination.totalPages },
                        (_, index) => index + 1
                    ).map(pageNumber => (
                        <button
                            type="button"
                            key={pageNumber}
                            className={
                                pageNumber === page
                                    ? 'is-active'
                                    : ''
                            }
                            onClick={() => changePage(pageNumber)}
                        >
                            {pageNumber}
                        </button>
                    ))}

                    <button
                        type="button"
                        disabled={page >= pagination.totalPages}
                        onClick={() => changePage(page + 1)}
                    >
                        Далее
                    </button>
                </nav>
            )}
        </section>
    );
}

export default NewsPage;