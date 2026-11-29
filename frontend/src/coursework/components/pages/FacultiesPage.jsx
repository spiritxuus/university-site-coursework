import InfoSection from '../common/InfoSection.jsx';
import { faculties } from '../../data/faculties.js';

function FacultiesPage(){
    return (
        <div className="faculties-page">
            {faculties.map(faculty => (
                <InfoSection
                    key = {faculty.id}
                    title = {faculty.title}
                    description = {faculty.description}
                    image = {faculty.image}
                    imageAlt = {faculty.imageAlt}
                    imageClassName = 'about-faculty-section__image'
                />
            ))}
        </div>    
    );
}

export default FacultiesPage;