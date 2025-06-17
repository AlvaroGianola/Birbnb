import { Box, Typography, Stack } from '@mui/material';
import WifiIcon from '@mui/icons-material/Wifi';
import PoolIcon from '@mui/icons-material/Pool';
import PetsIcon from '@mui/icons-material/Pets';
import LocalParkingIcon from '@mui/icons-material/LocalParking';

export function Features() {
    return (
        <Box sx={{ marginBottom: 2  }}>
            <Typography variant="h6" gutterBottom>
                ¿Qué ofrece este lugar?
            </Typography>
            <Stack direction="column" spacing={2}>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <WifiIcon />
                    <Typography>Wi-Fi</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <PoolIcon />
                    <Typography>Piscina</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <PetsIcon />
                    <Typography>Mascotas permitidas</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <LocalParkingIcon />
                    <Typography>Estacionamiento</Typography>
                </Stack>
            </Stack>
        </Box>
    );
}