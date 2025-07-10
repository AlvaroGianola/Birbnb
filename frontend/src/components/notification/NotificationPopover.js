import {
    ListItemButton,
    ListItemText,
    Popover,
    List,
    ListSubheader,
    Divider,
    CircularProgress,
    Box,
    Typography
} from "@mui/material";

export function NotificationPopover({ open, handleClose, anchorEl, notificaciones }) {

    const renderContent = () => {
        if (!notificaciones) {
            return (
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 2 }}>
                    <CircularProgress />
                </Box>
            );
        }

        if (notificaciones.length === 0) {
            return (
                <Box sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="body2">¡Estás al día!</Typography>
                    <Typography variant="caption" color="text.secondary">No hay notificaciones nuevas.</Typography>
                </Box>
            );
        }

        return notificaciones.map((noti) => {
            
            const mensaje = JSON.parse(noti.mensaje);
            
            return <ListItemButton
                key={noti.id}
                sx={{ alignItems: 'flex-start' }}
            >
                <ListItemText
                    primary={mensaje.saludo}
                    secondary={noti.fechaAlta ? new Date(noti.fechaAlta).toLocaleString() : ''}
                    slotProps={{
                        primary: {
                            sx: { fontWeight: 'medium' }
                        },
                        secondary: {
                            variant: 'caption'
                        }
                    }}
                />
            </ListItemButton>
        
        });
    };

    return (
        <Popover
            open={open}
            onClose={handleClose}
            anchorEl={anchorEl}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
            slotProps={{
                paper: {
                    sx: {
                        width: 360,
                        maxWidth: '100%',
                    }
                }
            }}
        >
            <List
                subheader={
                    <ListSubheader component="div" id="notification-subheader">
                        Notificaciones
                    </ListSubheader>
                }
                sx={{
                    maxHeight: 400,
                    overflow: 'auto',
                }}
            >
                {renderContent()}
            </List>

            <Divider />

            <Box sx={{ p: 1 }}>
                <ListItemButton component="button" sx={{ borderRadius: 1, textAlign: 'center' }}>
                    <ListItemText primary="Marcar todo como leído" />
                </ListItemButton>
            </Box>

        </Popover>
    );
}