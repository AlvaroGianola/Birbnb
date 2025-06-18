import { Box, Stack, Typography } from '@mui/material';
import GroupIcon from '@mui/icons-material/Group';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';

const enumMoneda = {
    0: "USD",
	1: "ARS",
	2: "BRL"
}
export function BookingInfo( { horarioCheckIn, horarioCheckOut, cantHuespedesMax, precioPorNoche, moneda }) {
    return (
        <Box>
            <Typography variant="h6" gutterBottom>
                Características de la reserva
            </Typography>

            <Stack direction="column" spacing={2}>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <GroupIcon />
                    <Typography>Capacidad: hasta {cantHuespedesMax} personas</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <AttachMoneyIcon />
                    <Typography>Precio por noche: ${precioPorNoche} {enumMoneda[moneda]} </Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <LoginIcon />
                    <Typography>Check-in: desde las {horarioCheckIn}</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <LogoutIcon />
                    <Typography>Check-out: hasta las {horarioCheckOut}</Typography>
                </Stack>
            </Stack>
        </Box>
    );
}