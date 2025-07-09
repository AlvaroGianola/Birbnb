import { reservasMock } from "../../mockData/reservasMock";
import { Link } from "react-router-dom";
import { useTheme } from "@mui/material/styles";
import "./Reservas.css";

export function Reservas() {

  const reservas = reservasMock;
  const theme = useTheme(); 

  return (
    <div className="reservas-container">
      <h1>Mis reservas</h1>

      {reservas.length === 0 ? (
        <p>No tenés reservas aún.</p>
      ) : (
        reservas.map((reserva) => (
          <Link
            key={reserva.id}
            to={`/alojamiento/${reserva.alojamientoId}`}
            className="reserva-card-link"
          >
            <div className="reserva-card">
              <h3 style={{ color: theme.palette.primary.main }}>
                {reserva.alojamiento}
              </h3>
              <p><strong>Estado:</strong> {reserva.estado}</p>
              <p><strong>Fechas:</strong> {reserva.rangoFechas.fechaInicio} a {reserva.rangoFechas.fechaFin}</p>
              <p><strong>Huéspedes:</strong> {reserva.cantHuespedes}</p>
              <p><strong>Precio por noche:</strong> ${reserva.precioPorNoche}</p>
            </div>
          </Link>
        ))
      )}
    </div>
  );
}
