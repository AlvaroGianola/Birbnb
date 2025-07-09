import { Paper, TextField, Button, Typography, Box } from "@mui/material";
import { useState } from "react";

const enumMoneda = {
    0: "USD",
	1: "ARS",
	2: "BRL"
}
export function Reservation( {cantHuespedesMax, precioPorNoche, moneda} ) {
    const [guests, setGuests] = useState(1);

    const handleSubmit = (event) => {
        event.preventDefault();
        
    }

    const increase = () => {
        if (guests < cantHuespedesMax) setGuests(guests + 1);
    };

    const decrease = () => {
        if (guests > 1) setGuests(guests - 1);
    };

    const precioTotal = Number(precioPorNoche) * guests;

    console.log("precioPorNoche:", precioPorNoche);
    console.log("moneda:", moneda);
    
    return (
        <Paper elevation={4} sx={{ padding: 3, position: 'sticky', top: 80 }}>
            <Typography variant="h6" color="primary">
                ${precioTotal.toLocaleString()} {enumMoneda[moneda]} por noche.
            </Typography>
            
            <form>
                <TextField
                    fullWidth
                    margin="normal"
                    type="date"
                    label="Fecha de entrada"
                    InputLabelProps={{ shrink: true }}
                    required
                />
                <TextField
                    fullWidth
                    margin="normal"
                    type="date"
                    label="Fecha de salida"
                    InputLabelProps={{ shrink: true }}
                    required
                />

                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="subtitle1">Cantidad de huéspedes</Typography>
                <Button variant="outlined" onClick={decrease} disabled={guests === 1}>
                    -
                </Button>
                <Typography sx={{ minWidth: 24, textAlign: 'center' }}>{guests}</Typography>
                <Button variant="outlined" onClick={increase} disabled={guests === 10}>
                    +
                </Button>
                </Box>

                <Button variant="contained" color="primary" fullWidth sx={{ mt: 2 }} onClick={handleSubmit}>
                    Reservar
                </Button>
            </form>
        </Paper>
    );
}