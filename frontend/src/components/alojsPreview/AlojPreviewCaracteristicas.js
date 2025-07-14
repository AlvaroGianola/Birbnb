import './AlojPreviewCaracteristicas.css'
import { Box, Typography, Stack } from '@mui/material';
import {enumCaracteristicas} from '../../utils/caracteristicasAlojamiento'


export function AlojPreviewCaracteristicas({ caracteristicas }) {
    return (
        <Box sx={{ marginBottom: 2  }}>
            <Stack direction="row" spacing={2}>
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
