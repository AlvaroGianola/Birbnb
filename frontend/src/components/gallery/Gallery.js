import { useState } from 'react';
import './Gallery.css';
export function Gallery({ fotos }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!fotos || fotos.length === 0) return null;

    const prevImage = () => {
        setCurrentIndex((currentIndex - 1 + fotos.length) % fotos.length);
    };

    const nextImage = () => {
        setCurrentIndex((currentIndex + 1) % fotos.length);
    };

    return (
        <div className="gallery">
            <button className="carousel-arrow" onClick= {prevImage} aria-label="Anterior">
                &#8592;
            </button>

            <img 
                src={fotos[currentIndex].path} 
                alt={fotos[currentIndex].descripcion ||`Imagen ${currentIndex + 1}`} 
                className="gallery-image"
            />

            <button className="carousel-arrow" onClick={nextImage} aria-label="Siguiente">
                &#8594;
            </button>
        </div>
    );
}