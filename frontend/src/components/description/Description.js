import { Box, Typography } from '@mui/material';
import Stack from '@mui/material/Stack';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import WifiIcon from '@mui/icons-material/Wifi';
import PoolIcon from '@mui/icons-material/Pool';
import PetsIcon from '@mui/icons-material/Pets';
import LocalParkingIcon from '@mui/icons-material/LocalParking';
import GroupIcon from '@mui/icons-material/Group';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'; 
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';

export function Description() {
    return (
        <Box>
            <Typography variant="h5">Departamento moderno.</Typography>
            <Typography sx={{ mt: 1 }}>
                Este alojamiento cuenta con dos habitaciones, 1 baño, cocina equipada y un amplio salón.
                Wifi y aire acondicionado incluidos.
            </Typography>

            <Typography variant="h6" gutterBottom>
                ¿Qué ofrece este lugar?
            </Typography>
            <List>
                <ListItem>
                    <ListItemIcon>
                        <WifiIcon />
                    </ListItemIcon>
                    <ListItemText primary="Wi-Fi" />
                </ListItem>
                <ListItem>
                    <ListItemIcon>
                        <PoolIcon />
                    </ListItemIcon>
                    <ListItemText primary="Piscina" />
                </ListItem>
                <ListItem>
                    <ListItemIcon>
                        <PetsIcon />
                    </ListItemIcon>
                    <ListItemText primary="Mascotas permitidas" />
                </ListItem>
                <ListItem>
                    <ListItemIcon>
                        <LocalParkingIcon />
                    </ListItemIcon>
                    <ListItemText primary="Estacionamiento" />
                </ListItem>
            </List>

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
