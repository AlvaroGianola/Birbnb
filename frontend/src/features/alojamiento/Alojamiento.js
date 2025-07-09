import React, { useEffect, useState } from 'react';
import './Alojamiento.css'; 
import { useParams } from 'react-router-dom';
import { alojamientos , MONEDAS, CARACTERISTICAS} from '../../mockData/alojamientosMock';
import { Gallery } from '../../components/gallery/Gallery';
import { Detail } from '../../components/detail/Detail'; 
import { Reservation } from '../../components/reservation/Reservation';
//import { getAlojamientoPorId } from '../../api/api';

export function Alojamiento() {
    const { id } = useParams();
    const alojamiento = alojamientos.find(a => a.id === id);

    //const [alojamiento, setAlojamiento] = useState()

    //useEffect(() => {
    //    getAlojamientoPorId(id).then(setAlojamiento)
    //}, [id])

    if (!alojamiento) return <div>Alojamiento no encontrado</div>;

    return (
        <div className="alojamiento-container">
            <h1>{alojamiento.nombre}</h1>

            <div className="gallery-section">
                <Gallery fotos={alojamiento.fotos ?? "Foto no encotrada"} />
            </div>

            <div className="alojamiento-content">
                <div className="alojamiento-left">
                    <Detail alojamiento={alojamiento} />
                </div>
                <div className="alojamiento-right">
                    <Reservation 
                        cantHuespedesMax={alojamiento.cantHuespedesMax}
                        precioPorNoche={alojamiento.precioPorNoche}
                        moneda={alojamiento.moneda}
                        alojamientoId={alojamiento.id}    
                    />
                </div>
            </div>  
        </div>
    );
}