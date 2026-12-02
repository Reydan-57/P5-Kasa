import accommodations from '../../data/accommodations.json';
import { useParams } from 'react-router-dom';
import NotFound from '../not_found/NotFound.jsx';
import Slideshow from '../../components/slideshow/Slideshow.jsx';
import './accommodation.scss'
import Collapse from '../../components/collapse/Collapse.jsx';
import Tag from '../../components/tag/Tag.jsx';
import Rating from '../../components/rating/Rating.jsx';
import Host from '../../components/host/Host.jsx';

function Accommodation() {
    const { id } = useParams();
    const accommodation = accommodations.find((accommodation) => accommodation.id === id);
    const equipments = accommodation ? accommodation.equipments : [];

    if (!accommodation) {
        return <NotFound />;
    }

    return (
        <div className='primary-accommodation-container'>
            <Slideshow pictures={accommodation.pictures} />
            <div className='secondary-accommodation-container'>
                <div className='accommodation-header-content'>
                    <div className='accommodation-info'>
                        <h1>{accommodation.title}</h1>
                        <p>{accommodation.location}</p>
                    </div>
                    <Host accommodation={accommodation} />
                </div>
                <div className='accommodation-content'>
                    <Tag className="accommodation-tag" accommodation={accommodation} />
                    <Rating accommodation={accommodation} />
                </div>
                <div className='accommodation-collapse'>
                    <Collapse
                        title="Description"
                        content={<p>{accommodation.description}</p>}
                    />
                    <Collapse
                        title="Équipements"
                        content={<ul>
                            {equipments.map((equipment, index) => (
                                <li key={index}> {equipment}</li>
                            ))}
                        </ul>}
                    />
                </div>
            </div>
        </div>
    );
}

export default Accommodation;