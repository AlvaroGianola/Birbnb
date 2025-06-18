import { FormControl, FormControlLabel, FormGroup, FormLabel, Popover, Checkbox, Divider } from "@mui/material";


export function CaracteristicasPopover({ handleClose, open, anchorEl, checked, handleToggle }) {

    return (
        <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
            }}
        >
            <FormControl sx={{ m: 2 }}>
                <FormLabel component="legend">Características</FormLabel>
                <Divider></Divider>
                <FormGroup>
                    {["Wifi", "Piscina", "Mascotas permitidas", "Estacionamiento"].map((value, index) => {
                        return (
                            <FormControlLabel
                                key={value}
                                control={
                                    <Checkbox checked={checked.includes(index)} onChange={handleToggle(index)} />
                                }
                                label={value}
                            />
                        )
                    })}
                </FormGroup>
            </FormControl>
        </Popover>
    )
}