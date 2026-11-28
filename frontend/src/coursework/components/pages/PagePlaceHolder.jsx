function PagePlaceholder({ title }){
    return (
        <section className="glass-panel about-section">
            <div className="about-section__text">
                <h2>{title}</h2>

                <p>
                    Содержимое страницы будет добавлено на следующем этапе.
                </p>
            </div>
        </section>
    );
}

export default PagePlaceholder;