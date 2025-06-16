import './Gallery.css';
export function Gallery() {
   
    return (
        <div className="gallery">
            <div className="main-image">
                <img
                    src="/images/alojamiento1.jpg"
                    alt="Imagen principal"
                />
            </div>
            <div className="side-images">
                <img
                    src="/images/alojamiento2.jpg"
                    alt="Imagen secundaria 1"
                />
                <img
                    src="/images/alojamiento3.jpg"
                    alt="Imagen secundaria 2"
                /> 
            </div>
        </div>
    );
}