import { Box, Button, Paper, TextField } from "@mui/material";
import { useAuthContext } from "../../store/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router";

async function login() {
    const response = await axios.post("/login")
    return response.data
}

export function Login() {
    const navigate = useNavigate()
    const { nombreUsuario, cambiarNombreUsuario, cambiarId } = useAuthContext()

    function handleIniciarSesion() {
        login().then((data) => {
            cambiarNombreUsuario(nombreUsuario)
            cambiarId(data)
            navigate("/")
        })
    }

    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            //backgroundColor: "primary.main" 
        }}>
            <Paper elevation={6} sx={{
                margin: "auto",
                gap: "2rem",
                display: "flex",
                flexDirection: "column",
                padding: "2rem"
            }}>
                <TextField
                    type="text"
                    value={nombreUsuario}
                    onChange={(e) => cambiarNombreUsuario(e.target.value)}
                    label="Nombre de usuario"
                    fullWidth

                />
                <Button
                    variant="contained"
                    onClick={handleIniciarSesion}
                >Inciar Sesión</Button>
            </Paper>
        </Box>


    )
}