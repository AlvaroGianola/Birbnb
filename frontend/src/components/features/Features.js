import { Box, Typography, Stack } from '@mui/material';
import { enumCaracteristicas } from '../../utils/caracteristicasAlojamiento';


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