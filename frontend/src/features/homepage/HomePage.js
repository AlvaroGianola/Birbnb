import { Box } from "@mui/material"
import { SearchBar } from "../../components/searchbar/SearchBar"
import { apiClient } from "../../api/api"
import { useEffect } from "react"


export function HomePage() {
    /*
    // Para probar el envío de una reserva
    useEffect(() => {
        apiClient.post("/reservas", {
        "cantHuespedes": 2,
        "idAlojamiento": "686deffe3562b117ca4c518a",
        "rangoFechas": {
            "fechaInicio": "2025-10-15",
            "fechaFin": "2025-10-25"
        },
        "motivo": "porque sí"
    }
    ).then(response => {
        console.log("Reserva creada:", response.data);})
    .catch(error => console.error("Error al crear la reserva:", error));
    }, [])
    */

        return <>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                <SearchBar />
            </Box>

        </>
    }