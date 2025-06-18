import { ListItemButton, ListItemText, Popover, List, ListSubheader, Divider } from "@mui/material";

export function NotificationPopover({ open, handleClose, anchorEl, notificaciones }) {

    return (
        <Popover
            open={open}
            onClose={handleClose}
            anchorEl={anchorEl}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
            }}
        >

            <List>
                <ListSubheader>Notificaciones</ListSubheader>
                
                <Divider/>
                { notificaciones ? notificaciones.map((noti) => {
                    if(!notificaciones.length) return <p>¡Estás al día!</p>
                    
                    return (
                        <ListItemButton>{noti.mensaje}</ListItemButton>
                    )
                }): <p>Cargando...</p>}
                <Divider/>
                <ListItemButton>
                    <ListItemText>Marcar como leídas</ListItemText>
                </ListItemButton>

            </List>
        </Popover>
    )
}