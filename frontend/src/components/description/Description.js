import { Box, Typography } from '@mui/material';
export function Description({ descripcion }) {
    return (
        <Box sx={{ marginBottom: 2  }}>
            <Typography sx={{ mt: 1 }}>
                {descripcion}
            </Typography>
        </Box>
    );
}