import React from 'react';
import './Alojamiento.css'; 
import { Gallery } from '../../components/gallery/Gallery';
import { Detail } from '../../components/detail/Detail'; 
import { Reservation } from '../../components/reservation/Reservation';
export function Alojamiento() {
    return (
        <div className="alojamiento-container">
            <h1>Alojamiento</h1>

            <div className="gallery-section">
                <Gallery />
            </div>

            <div className="alojamiento-content">
                <div className="alojamiento-left">
                    <Detail />
                </div>
                <div className="alojamiento-right">
                    <Reservation />
                </div>
            </div>
        </div>
    );
}