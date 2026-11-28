function PagePlaceholder({ title }){
    return (
        <section className="glass-panel about-section">
            <div className="about-section__text">
                <h2>{title}</h2>

                <p>
                    Содержимое страницы.
                </p>
            </div>
        </section>
    );
}

export default PagePlaceholder;