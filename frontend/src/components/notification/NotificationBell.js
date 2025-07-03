import { Badge, IconButton, Tooltip } from "@mui/material"
import NotificationsIcon from '@mui/icons-material/Notifications'
import { useEffect, useState } from "react"
import { NotificationPopover } from "./NotificationPopover"
import { getNotificacionesLeidas } from "../../api/api"

export function NotificationBell() {
    const [anchorEl, setAnchorEl] = useState(null)
    const [notificaciones, setNotificaciones] = useState(null)
    const open = Boolean(anchorEl)

    const ID_USUARIO = "1" // De algún lado hay que sacarlo

    function buscarNotificaciones() {
        //getNotificacionesLeidas(ID_USUARIO, false).then(setNotificaciones)
    }

    function handleClick(event) {
        buscarNotificaciones()
        setAnchorEl(event.currentTarget)
    }

    function handleClose() {
        setNotificaciones(null)
        setAnchorEl(null)
    }

    useEffect(()=> {
        buscarNotificaciones()
    }, [])

    const cantidadNotificaciones = notificaciones ? notificaciones.length : 0

    return (
        <>
            <Tooltip title={tituloSegunCantidad(cantidadNotificaciones)}>
                <IconButton onClick={handleClick}>
                    <Badge badgeContent={cantidadNotificaciones} color="error">
                        <NotificationsIcon />
                    </Badge>

                </IconButton>
            </Tooltip>
            <NotificationPopover
                anchorEl={anchorEl}
                open={open}
                handleClose={handleClose}
                notificaciones={notificaciones}
            />
        </>
    )
}

function tituloSegunCantidad(cantidad) {
    const tituloConCantidad = `tenés ${cantidad} notificaciones`
    const tituloSinCantidad = "No tenés notificaciones"
    return cantidad ? tituloConCantidad : tituloSinCantidad
}