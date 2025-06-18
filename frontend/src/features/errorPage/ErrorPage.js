import { Button, Typography, Box, Stack } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

export function ErrorPage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        px: 2,
        position: 'relative',
        top: 0,
      }}
    >
      <Typography
        variant="h2"
        component="div"
        sx={{
          fontWeight: "bold",
          mb: 2,
          color: "#000000",
        }}
      >
        Error 404
      </Typography>

      <Typography variant="h4" sx={{ mb: 1, color: "#000000" }}>
        ¡Ups! Algo salió mal.
      </Typography>

      <Typography variant="body1" sx={{ mb: 4, color: "#000000" }}>
        Lo sentimos, no pudimos encontrar la página que estabas buscando.
      </Typography>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        justifyContent="center"
      >
        <Button
          variant="contained"
          onClick={() => navigate(-1)}
          sx={{
            borderRadius: "30px",
            px: 4,
            py: 1.5,
            textTransform: "none",
            fontSize: "1rem",
            "&:hover": {
              fontSize: "1.05rem",
            },
          }}
        >
          Volver atrás
        </Button>

        <Button
          variant="contained"
          component={Link}
          to="/"
          sx={{
            borderRadius: "30px",
            px: 4,
            py: 1.5,
            textTransform: "none",
            fontSize: "1rem",
            "&:hover": {
              fontSize: "1.05rem",
            },
          }}
        >
          Inicio
        </Button>
      </Stack>
    </Box>
  );
}
