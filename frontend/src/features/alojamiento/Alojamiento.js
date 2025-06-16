import React from 'react';
import './Alojamiento.css'; 
import { Gallery } from '../../components/gallery/Gallery';
import { Description } from '../../components/description/Description'; 
export function Alojamiento() {
    return (
        <div className="alojamiento-container">
            <h1>Alojamiento</h1>

            <div className="gallery-section">
                <Gallery />
            </div>

            <div className="alojamiento-content">
                <Description />
            </div>
        </div>
    );
}