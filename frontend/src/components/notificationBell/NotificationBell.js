import { Badge, IconButton, Tooltip } from "@mui/material"
import NotificationsIcon from '@mui/icons-material/Notifications'
import { useState } from "react"
import { NotificationPopover } from "../notificationPopover/NotificationPopover"
export function NotificationBell({ cantidadNotificaciones }) {
    const [anchorEl, setAnchorEl] = useState(null)
    const open = Boolean(anchorEl)

    function handleClick(event) {
        setAnchorEl(event.currentTarget)
    }

    function handleClose() {
        setAnchorEl(null)
    }

    return (
        <>
            <Tooltip title={tituloSegunCantidad(cantidadNotificaciones)}>
                <IconButton onClick={handleClick}>
                    <Badge badgeContent={cantidadNotificaciones} color="error">
                        <NotificationsIcon />
                    </Badge>

                </IconButton>
            </Tooltip>
            <NotificationPopover anchorEl={anchorEl} open={open} handleClose={handleClose}/>
        </>
    )
}

function tituloSegunCantidad(cantidad) {
    const tituloConCantidad = `tenés ${cantidad} notificaciones`
    const tituloSinCantidad = "No tenés notificaciones"
    return cantidad ? tituloConCantidad : tituloSinCantidad
}