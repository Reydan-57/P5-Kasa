import { useState } from 'react';
import arrow from '../../assets/arrow.webp';
import './Collapse.scss'

function Collapse({ title, content }) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="collapse">
            <h3>
                <button className="collapse-header" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
                    {title}
                    <img className={`collapse-arrow ${isOpen ? 'open' : ''}`} src={arrow} alt="" />
                </button>
            </h3>
            <div className={`collapse-content ${isOpen ? 'open' : ''}`}>
                <div className="collapse-inner" aria-hidden={!isOpen}>
                    {content}
                </div>
            </div>
        </div>
    );
}

export default Collapse;