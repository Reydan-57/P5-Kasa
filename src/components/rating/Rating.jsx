import starIcon from '../../assets/star.webp';
import './Rating.scss';

function Rating({ accommodation }) {
    const rating = accommodation.rating;
    const stars = [];

    for (let i = 1; i <= 5; i++) {
        stars.push(
            <span aria-hidden="true" key={i} className={i <= rating ? "star-filled" : "star"}>
                <img src={starIcon} alt="" />
            </span>
        );
    }

    return <div role="img" className="rating" aria-label={`Note : ${rating} sur 5`}>{stars}</div>;
}

export default Rating;