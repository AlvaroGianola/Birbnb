import { Box, Typography, Stack } from '@mui/material';
import WifiIcon from '@mui/icons-material/Wifi';
import PoolIcon from '@mui/icons-material/Pool';
import PetsIcon from '@mui/icons-material/Pets';
import LocalParkingIcon from '@mui/icons-material/LocalParking';

const enumCaracteristicas = {
  0: { label: "Wi-Fi", icon: <WifiIcon /> },
  1: { label: "Piscina", icon: <PoolIcon /> },
  2: { label: "Mascotas permitidas", icon: <PetsIcon /> },
  3: { label: "Estacionamiento", icon: <LocalParkingIcon /> }
};

export function Features({ caracteristicas }) {
    return (
        <Box sx={{ marginBottom: 2  }}>
            <Typography variant="h6" gutterBottom>
                ¿Qué ofrece este lugar?
            </Typography>
            <Stack direction="column" spacing={2}>
                {caracteristicas.map((c) => (
                    <Stack key={c} direction="row" alignItems="center" spacing={1}>
                        {enumCaracteristicas[c]?.icon}
                        <Typography>{enumCaracteristicas[c]?.label}</Typography>
                    </Stack>
                ))}
            </Stack>
        </Box>
    );
}