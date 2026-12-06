import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import './Rating.scss';

function Rating({ accommodation }) {
    const starIcon = <FontAwesomeIcon icon={faStar} />;
    const rating = accommodation.rating;
    const stars = [];

    for (let i = 1; i <= 5; i++) {
        stars.push(
            <span aria-hidden="true" key={i} className={i <= rating ? "star-filled" : "star"}>
                {starIcon}
            </span>
        );
    }

    return <div role="img" className="rating" aria-label={`Note : ${rating} sur 5`}>{stars}</div>;
}

export default Rating;