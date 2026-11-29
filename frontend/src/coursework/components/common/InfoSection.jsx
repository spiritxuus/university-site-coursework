function InfoSection({
    title,
    description,
    image,
    imageAlt,
    imageClassName = 'about-section__image'
}) {
    return (
        <section className="glass-panel about-section">
            <div className="about-section__text">
                <h2>{title}</h2>
                <p>{description}</p>
            </div>

            <img src={image} alt={imageAlt} className={imageClassName} />
        </section>
    );
}

export default InfoSection;