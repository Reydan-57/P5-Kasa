import { useState } from "react"
import './Slideshow.scss'
import arrow from '../../assets/slide_arrow.webp'


function Slideshow({ pictures }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    function nextSlide() {
        setCurrentIndex(
            currentIndex === pictures.length - 1 ? 0 : currentIndex + 1);
    }
    function prevSlide() {
        setCurrentIndex(
            currentIndex === 0 ? pictures.length - 1 : currentIndex - 1);
    }
    return (
        <div className="slideshow">
            <img src={pictures[currentIndex]} alt={`Photo ${currentIndex + 1} du logement`} />
            {pictures.length >= 2 && <>
                <button aria-label="Photo précédente" className="left-button" onClick={prevSlide}><img src={arrow} alt=""/></button>
                <button aria-label="Photo suivante" className="right-button" onClick={nextSlide}><img src={arrow} alt=""/></button>
                <p>{`${currentIndex + 1}/${pictures.length}`}</p>
            </>}
        </div>
    )
}

export default Slideshow