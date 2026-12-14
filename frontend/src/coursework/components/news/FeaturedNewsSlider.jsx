import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { setFeaturedNews, selectFeaturedNews } from '../../features/news/newsSlice.js';

function FeaturedNewsSlider() {
    const dispatch = useDispatch();
    const news = useSelector(selectFeaturedNews);
    const [activeSlide, setActiveSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        axios.get('/api/news.php', {
            params: {
                limit: 4
            }
        })
            .then(response => {
                if (!response.data.ok) {
                    throw new Error(response.data.error);
                }

                dispatch(setFeaturedNews(response.data.news));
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
    }, [dispatch]);

    const slides = [];
    for (let i = 0; i < news.length; i += 2) {
        slides.push(news.slice(i, i + 2));
    }

    useEffect(() => {
        if (activeSlide >= slides.length) {
            setActiveSlide(0);
        }
    }, [activeSlide, slides.length]);

    useEffect(() => {
        if (isPaused || slides.length <= 1) {
            return;
        }

        const timer = setInterval(() => {
            setActiveSlide(current => (
                (current + 1) % slides.length
            ));
        }, 5000);

        return () => {
            clearInterval(timer);
        };
    }, [isPaused, slides.length]);

    const previousSlide = () => {
        setActiveSlide(current => {
            return current === 0
                ? slides.length - 1
                : current - 1;

        });
    };

    const nextSlide = () => {
        setActiveSlide(current => (
            (current + 1) % slides.length
        ));
    };


    if (loading) {
        return <p>Загрузка новостей...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (news.length === 0) {
        return <p>Пока нет опубликованных новостей.</p>;
    }

    return (

        <div
            className="featured-news"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className="featured-news__viewport">
                <div
                    className="featured-news__track"
                    style={{
                        transform: `translateX(-${activeSlide * 100}%)`
                    }}
                >
                    {slides.map((slide, slideIndex) => (
                        <div
                            className="featured-news__slide"
                            key={slideIndex}
                        >
                            {slide.map(newsItem => (
                                <article
                                    className="featured-news__card"
                                    key={newsItem.id}
                                >
                                    <h3>{newsItem.title}</h3>
                                    <p>{newsItem.shortText}</p>
                                    <Link to={`/news/${newsItem.id}`} className="glass-panel more-link">
                                        Читать далее
                                    </Link>
                                </article>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            {slides.length > 1 && (
                <div className="featured-news__controls">
                    <button type="button" onClick={previousSlide} aria-label="Предыдущие новости">
                        &#10094;
                    </button>

                    <div className="featured-news__dots">
                        {slides.map((_, index) => (
                            <button
                                type="button"
                                key={index}
                                className={
                                    index === activeSlide
                                        ? 'is-active'
                                        : ''
                                }
                                onClick={() => setActiveSlide(index)}
                            />
                        ))}
                    </div>
                    <button  type="button" onClick={nextSlide} aria-label="Следующие новости">
                        &#10095;
                    </button>
                </div>
            )}
        </div>
    );
}

export default FeaturedNewsSlider;