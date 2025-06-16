import { useState } from "react"
import { Button, IconButton, Paper, TextField } from "@mui/material"
import { Search } from "@mui/icons-material"
import { CaracteristicasPopover } from "../caracteristicasPopover/CaracteristicasPopover"

export function SearchBar() {
    const [ubicacionText, setUbicacionText] = useState("")
    const [PrecioMinText, setPrecioMinText] = useState("")
    const [PrecioMaxText, setPrecioMaxText] = useState("")
    const [anchorEl, setAnchorEl] = useState(null)

    const openCaracteristicaPopover = Boolean(anchorEl)

    function handleClick(event) {
        setAnchorEl(event.currentTarget)
    }

    function handleClose() {
        setAnchorEl(null)
    }

    return (
        <>
            <Paper 
            sx={{
                    // No es que esté "completo esto, se puede seguir ajustando
                    p: '8px', 
                    display: 'flex',
                    flexDirection: {xs:"column", md: "row"},
                    alignItems: 'center',
                    borderRadius: '28px', 
                    gap: '8px',  
                    width: 'fit-content', 
                    margin: 'auto',
                    marginY: 50,
            }} 
            elevation={2}>
                <TextField
                    type="search"
                    value={ubicacionText}
                    onChange={(e) => setUbicacionText(e.target.value)}
                    placeholder="Ubicación"
                    size="small"
                />
                <TextField
                    type="search"
                    value={PrecioMinText}
                    onChange={(e) => setPrecioMinText(e.target.value)}
                    placeholder="Precio mínimo"
                    size="small"
                />
                <TextField
                    type="search"
                    value={PrecioMaxText}
                    onChange={(e) => setPrecioMaxText(e.target.value)}
                    placeholder="Precio máximo"
                    size="small"
                />
                <Button
                sx={{height:"40px"}}
                    variant="outlined"
                    onClick={handleClick}
                >Filtros</Button>
                <IconButton 
                    aria-label="Botón de buscar"
                    sx={{
                        height:"40px",
                        backgroundColor: "primary.main", 
                        color: "primary.contrastText", 
                        '&:hover': {
                            backgroundColor: "primary.dark",
                        },
                    }}
                >
                    <Search />
                </IconButton>
                <CaracteristicasPopover anchorEl={anchorEl} open={openCaracteristicaPopover} handleClose={handleClose} />
            </Paper>
        </>
    )
}