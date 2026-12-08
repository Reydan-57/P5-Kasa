import './Banner.scss'

function Banner({ title, className, titleClassName }) {
    return (
        <div
            className={`banner ${className || ''}`}>
            {title && <h1 className={titleClassName || ''}>{title}</h1>}
        </div>
    );
}

export default Banner;