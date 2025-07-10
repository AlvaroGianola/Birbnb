import { Paper, TextField, Button, Typography, Box } from "@mui/material";
import { useState } from "react";
import { crearReserva } from "../../api/api";
import { useKeycloak } from "../../store/KeycloakProvider";

const enumMoneda = {
    0: "USD",
	1: "ARS",
	2: "BRL"
}
export function Reservation( {cantHuespedesMax, precioPorNoche, moneda, alojamientoId} ) {
    const [guests, setGuests] = useState(1);
    const [checkInDate, setCheckInDate] = useState("");
    const [checkOutDate, setCheckOutDate] = useState("");
    const {estaAutenticado, handleLogin} = useKeycloak(); 

    const increase = () => {
        if (guests < cantHuespedesMax) setGuests(guests + 1);
    };

    const decrease = () => {
        if (guests > 1) setGuests(guests - 1);
    };

    const precioTotal = Number(precioPorNoche) * guests;

    const reservaInvalida =
    !checkInDate || !checkOutDate || checkOutDate <= checkInDate;

    const handleSubmit = async (e) => {
    e.preventDefault();
    if (reservaInvalida) {
        alert("La fecha de salida debe ser posterior a la de entrada.");
        return;
    }
    if(!estaAutenticado()) {
        handleLogin();
        return;
    }

    const reservaData = {
        idAlojamiento: alojamientoId,
        cantHuespedes: guests,
        precioPorNoche,
        rangoFechas: {
            fechaInicio: checkInDate,
            fechaFin: checkOutDate,
        },
        motivo: "Reserva de alojamiento"
    };
    console.log("Datos de la reserva:", reservaData);

    try {
        const response = await crearReserva(reservaData);
        console.log("Reserva exitosa:", response);
        alert("Reserva confirmada");
    } catch (error) {
        console.error("Error al hacer la reserva:", error);
        alert("Ocurrió un error al hacer la reserva");
    }
};

    
    return (
        <Paper elevation={4} sx={{ padding: 3, position: 'sticky', top: 80 }}>
            <Typography variant="h6" color="primary">
                ${precioTotal.toLocaleString()} {enumMoneda[moneda]} por noche.
            </Typography>
            
            <form onSubmit={handleSubmit}>
                <TextField
                    fullWidth
                    margin="normal"
                    type="date"
                    label="Fecha de entrada"
                    InputLabelProps={{ shrink: true }}
                    required
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    onFocus={(e) => e.target.showPicker?.()}
                />
                <TextField
                    fullWidth
                    margin="normal"
                    type="date"
                    label="Fecha de salida"
                    InputLabelProps={{ shrink: true }}
                    required
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    inputProps={{
                        min: checkInDate
                    }}
                    onFocus={(e) => e.target.showPicker?.()}
                />

                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="subtitle1">Cantidad de huéspedes</Typography>
                <Button variant="outlined" onClick={decrease} disabled={guests === 1}>
                    -
                </Button>
                <Typography sx={{ minWidth: 24, textAlign: 'center' }}>{guests}</Typography>
                <Button variant="outlined" onClick={increase} disabled={guests === cantHuespedesMax}>
                    +
                </Button>
                </Box>
                <Button 
                    variant="contained" 
                    color="primary" 
                    fullWidth 
                    sx={{ mt: 2 }}
                    type="submit"
                    disabled={reservaInvalida}
                >
                    Reservar
                </Button>
            </form>
        </Paper>
    );
}