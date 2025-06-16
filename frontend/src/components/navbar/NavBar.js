import { AppBar, Button, Toolbar, Typography } from "@mui/material";
import { NotificationBell } from "../notificationBell/NotificationBell";

export function NavBar() {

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
                    <Typography variant="h5" sx={{ flexGrow: 1 }}>Birbnb</Typography>
                    <NotificationBell cantidadNotificaciones={6} />
                    <Button variant="contained">iniciar sesión</Button>
                </Toolbar>
            </AppBar>
        </>
    )
}