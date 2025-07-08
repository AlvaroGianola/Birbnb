import { AppBar, Button, Toolbar, Typography, IconButton, Tooltip } from "@mui/material";
import { NotificationBell } from "../notification/NotificationBell";
import { AccountCircle } from '@mui/icons-material';
import { useNavigate } from "react-router";
import { useKeycloak } from "../../store/KeycloakProvider";

export function NavBar() {
    const navigate = useNavigate()
    const { handleLogin, handleLogout, estaAutenticado } = useKeycloak()

    return (
        <>
            <AppBar
                sx={{
                    backgroundColor: "white",
                    color: "text.primary",
                    //borderBottom: '1px solid #e0e0e0'
                }}
                elevation={2}
                position="static"
            >
                <Toolbar sx={{ gap: 3, marginX: 5 }}>
                    <Button
                        variant="h1"
                        sx={{ fontSize: 24 }}
                        onClick={() => navigate("/")}
                    >Birbnb</Button>
                    <Typography sx={{ flexGrow: 1 }}></Typography>
                    <NotificationBell />
                    {estaAutenticado() ? (<Button
                        variant="outlined"
                        onClick={handleLogout}
                        sx={{
                            display: {
                                xs: "none",
                                md: "block"
                            }
                        }}
                    >Cerrar sesión</Button>) : (<Button
                        variant="contained"
                        onClick={handleLogin}
                        sx={{
                            display: {
                                xs: "none",
                                md: "block"
                            }
                        }}
                    >iniciar sesión</Button>)}
                    <Tooltip title="Iniciar sesión">
                        <IconButton
                            color="primary"
                            sx={{ display: { xs: "block", md: "none" } }}
                        >
                            <AccountCircle fontSize="large" />
                        </IconButton>
                    </Tooltip>
                </Toolbar>
            </AppBar>
        </>
    )
}