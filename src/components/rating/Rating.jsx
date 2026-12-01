import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import './rating.scss';

function Rating({ logement }) {
    const starIcon = <FontAwesomeIcon icon={faStar} />;
    const rating = logement.rating;
    const stars = [];

    for (let i = 1; i <= 5; i++) {
        stars.push(
            <span key={i} className={i <= rating ? "star-filled" : "star"}>
                {starIcon}
            </span>
        );
    }

    return <div className="rating">{stars}</div>;
}

export default Rating;