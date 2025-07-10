import React from "react";
import "./AlojPreview.css"; // Asegúrate de tener un archivo CSS para estilos
import {AlojPreviewCaracteristicas} from "./AlojPreviewCaracteristicas"; // Importa el componente de características
import { Link } from "react-router-dom"; // Importa Link para la navegación

const AlojPreview = ({ alojamiento, key }) => {
  const imagenes = alojamiento?.fotos;
  const tieneImagen = Array.isArray(imagenes) && imagenes.length > 0;
  return (
    <Link to={`/alojamiento/${alojamiento.id}`} className="alojamiento-preview" key={alojamiento.id}>
      <div className="alojamiento-img-container">
        {tieneImagen ? (
          <img
            src={imagenes[0].path}
            alt={imagenes[0].descripcion || "Imagen del alojamiento"}
            className="alojamiento-image"
          />
        ) : (
          <div className="alojamiento-imagen-no-disponible">No hay imagen disponible</div>
        )}
      </div>
      <div className="alojamiento-info">

        <h1 className="alojamiento-title">
          {alojamiento?.nombre}
        </h1>
        <h1 className="alojamiento-precio">
          ${alojamiento?.precioPorNoche} {alojamiento ? monedaAstring(alojamiento.moneda) : ""}
        </h1>
        <h4 className="alojamiento-descripcion">
          {alojamiento?.descripcion}
        </h4>
        <div className="alojamiento-caracteristicas">
          <AlojPreviewCaracteristicas caracteristicas={alojamiento.caracteristicas} />
        </div>
      </div>
    </Link>
  );
};
export default AlojPreview;

function monedaAstring(numero) {
  switch (numero) {
    case 0: return "U$D"
    case 1: return "AR$"
    case 2: return "BR$"
    default:
      return "SOLES PERUANOS"
  }
}