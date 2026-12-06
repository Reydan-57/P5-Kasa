import './Card.scss'

function Card({ accommodation }) {
    return (
        <div className="card"
            style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.40)), url(${accommodation.cover})`}}
        >
            <h2>{accommodation.title}</h2>
        </div>
    );
}

export default Card;