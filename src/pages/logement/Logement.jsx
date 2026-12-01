import logements from '../../data/logements.json';
import { useParams } from 'react-router-dom';
import NotFound from '../not_found/NotFound.jsx';
import Slideshow from '../../components/slideshow/Slideshow.jsx';
import './logement.scss'
import Collapse from '../../components/collapse/Collapse.jsx';
import Tag from '../../components/tag/Tag.jsx';
import Rating from '../../components/rating/Rating.jsx';
import Host from '../../components/host/Host.jsx';

function Logement() {
    const { id } = useParams();
    const logement = logements.find((logement) => logement.id === id);
    const equipments = logement ? logement.equipments : [];

    if (!logement) {
        return <NotFound />;
    }

    return (
        <div className='primary-logement-container'>
            <Slideshow pictures={logement.pictures} />
            <div className='secondary-logement-container'>
                <div className='logement-header-content'>
                    <div className='logement-info'>
                        <h1>{logement.title}</h1>
                        <p>{logement.location}</p>
                    </div>
                    <Host logement={logement} />
                </div>
                <div className='logement-content'>
                    <Tag className="logement-tag" logement={logement} />
                    <Rating logement={logement} />
                </div>
                <div className='logement-collapse'>
                    <Collapse
                        title="Description"
                        content={logement.description}
                    />
                    <Collapse
                        title="Équipements"
                        content={equipments.map((equipment, index) => (
                            <li key={index}> {equipment}</li>
                        ))}
                    />
                </div>
            </div>
        </div>
    );
}

export default Logement;