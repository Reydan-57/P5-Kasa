import './tag.scss'

function Tag({ logement, className }) {
    return (
        <div className={`tag-container ${className}`}>
            {logement.tags.map((tag, index) => (
                <div key={index} className="tag">
                    {tag}
                </div>
            ))}
        </div>
    );
}

export default Tag;