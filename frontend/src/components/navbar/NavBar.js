import { AppBar, Button, Toolbar, Typography } from "@mui/material";
import { NotificationBell } from "../notificationBell/NotificationBell";
import { useNavigate } from "react-router";

export function NavBar() {
    const navigate = useNavigate()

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
                    <NotificationBell cantidadNotificaciones={6} />
                    <Button variant="contained">iniciar sesión</Button>
                </Toolbar>
            </AppBar>
        </>
    )
}