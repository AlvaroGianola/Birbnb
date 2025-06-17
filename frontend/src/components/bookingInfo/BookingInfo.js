import { Box, Stack, Typography } from '@mui/material';
import GroupIcon from '@mui/icons-material/Group';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';

export function BookingInfo() {
    return (
        <Box>
            <Typography variant="h6" gutterBottom>
                Características de la reserva
            </Typography>

            <Stack direction="column" spacing={2}>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <GroupIcon />
                    <Typography>Capacidad: hasta 4 personas</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <AttachMoneyIcon />
                    <Typography>Precio por noche: $200</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <LoginIcon />
                    <Typography>Check-in: desde las 10:00</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <LogoutIcon />
                    <Typography>Check-out: hasta las 12:00</Typography>
                </Stack>
            </Stack>
        </Box>
    );
}