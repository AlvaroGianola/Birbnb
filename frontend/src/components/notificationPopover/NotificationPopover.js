import { ListItemButton, ListItemText, Popover, List, ListSubheader, Divider } from "@mui/material";

export function NotificationPopover({ open, handleClose, anchorEl }) {

    return (
        <Popover
            open={open}
            onClose={handleClose}
            id="simple-popover"
            anchorEl={anchorEl}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
            }}
        >

            <List>
                <ListSubheader>Notificaciones</ListSubheader>
                <Divider/>
                <ListItemButton>
                    <ListItemText>hola</ListItemText>
                </ListItemButton>
                <ListItemButton>
                    <ListItemText>chau</ListItemText>
                </ListItemButton>
            </List>
        </Popover>
    )
}