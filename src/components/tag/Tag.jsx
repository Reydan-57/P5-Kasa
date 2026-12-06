import './Tag.scss'

function Tag({ accommodation, className }) {
    return (
        <div className={`tag-container ${className}`}>
            {accommodation.tags.map((tag, index) => (
                <div key={index} className="tag">
                    {tag}
                </div>
            ))}
        </div>
    );
}

export default Tag;