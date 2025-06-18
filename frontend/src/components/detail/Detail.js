import { Box, Divider } from '@mui/material';
import { Description } from "../../components/description/Description";
import { Features } from "../../components/features/Features";
import { BookingInfo } from '../bookingInfo/BookingInfo';

export function Detail({ alojamiento }) {
    return (
        <Box>
            <Description descripcion={alojamiento.descripcion} />
            <Divider sx={{ mb: 3 }} />
            <Features caracteristicas={alojamiento.caracteristicas} />
            <Divider sx={{ mb: 3 }} />
            <BookingInfo 
                horarioCheckIn={alojamiento.horarioCheckIn}
                horarioCheckOut={alojamiento.horarioCheckOut}
                cantHuespedesMax={alojamiento.cantHuespedesMax} 
                precioPorNoche={alojamiento.precioPorNoche} 
                moneda={alojamiento.moneda} 
            />
        </Box>
    );
}
