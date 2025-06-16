import { FormControl, FormControlLabel, FormGroup, FormLabel, Popover, Checkbox, Divider } from "@mui/material";
import { useState } from "react";


export function CaracteristicasPopover({ handleClose, open, anchorEl }) {

    const [state, setState] = useState({
        wifi: false,
        piscina: false,
        mascotas: false,
        estacionamiento: false,
    })

    const handleChange = (event) => {
        setState({
            ...state,
            [event.target.name]: event.target.checked,
        })
    }


    return (
        <>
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
                        <FormControlLabel
                            control={
                                <Checkbox checked={state.wifi} onChange={handleChange} name="wifi" />
                            }
                            label="Wifi"
                        />
                        <FormControlLabel
                            control={
                                <Checkbox checked={state.piscina} onChange={handleChange} name="piscina" />
                            }
                            label="Piscina"
                        />
                        <FormControlLabel
                            control={
                                <Checkbox checked={state.mascotas} onChange={handleChange} name="mascotas" />
                            }
                            label="Mascotas permitidas"
                        />
                        <FormControlLabel
                            control={
                                <Checkbox checked={state.estacionamiento} onChange={handleChange} name="estacionamiento" />
                            }
                            label="Estacionamiento"
                        />
                    </FormGroup>
                </FormControl>
            </Popover>
        </>
    )
}