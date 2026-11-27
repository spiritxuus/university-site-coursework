import { useNavigate } from 'react-router-dom';

function NotFoundPage() {
    const navigate = useNavigate()

    return (
        <section>
            <h2> 404 ERROR - PAGE NOT FOUND </h2>

            <button type = "button" onClick = {() => navigate('/')}>
                Назад
            </button>
        </section>
    );
}

export default NotFoundPage;