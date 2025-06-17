import { Box, Typography } from '@mui/material';
export function Description() {
    return (
        <Box sx={{ marginBottom: 2  }}>
            <Typography variant="h5">Departamento moderno.</Typography>
            <Typography sx={{ mt: 1 }}>
                Este alojamiento cuenta con dos habitaciones, 1 baño, cocina equipada y un amplio salón.
                Wifi y aire acondicionado incluidos.
            </Typography>
        </Box>
    );
}