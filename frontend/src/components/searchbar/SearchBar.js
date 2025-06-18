import { useState } from "react"
import { Button, IconButton, Paper, TextField } from "@mui/material"
import { Search } from "@mui/icons-material"
import { CaracteristicasPopover } from "./CaracteristicasPopover"
import { useNavigate, useSearchParams } from "react-router-dom"

export function SearchBar({page}) {
    const navigate = useNavigate()
    // Para que los filtros tengan puestos incialmente los que están en la url
    const [searchParams] = useSearchParams()

    const [ubicacionText, setUbicacionText] = useState(searchParams.get("ubicacion") ?? "")
    const [PrecioMinText, setPrecioMinText] = useState(searchParams.get("precioMin") ?? "")
    const [PrecioMaxText, setPrecioMaxText] = useState(searchParams.get("precioMax") ?? "")
    const [cantidadHuespedesText, setCantidadHuespedesText] = useState(searchParams.get("cantidadHuespedes") ?? "")
    
    const caracteristicas = searchParams.getAll("caracteristicas").map(Number)
    const [checkedCaracteristicas, setCheckedCaracteristica] = useState(caracteristicas)
    const [anchorElCaracteristicas, setAnchorElCaracteristica] = useState(null)

    function handleClick(event) {
        setAnchorElCaracteristica(event.currentTarget)
    }

    const handleToggleCaracteristicas = (value) => () => {
        const currentIndex = checkedCaracteristicas.indexOf(value);
        const newChecked = [...checkedCaracteristicas];

        if (currentIndex === -1) {
            newChecked.push(value);
        } else {
            newChecked.splice(currentIndex, 1);
        }

        setCheckedCaracteristica(newChecked);
    };

    const openCaracteristicasPopover = Boolean(anchorElCaracteristicas)

    function handleSearchClick() {
        const paramsBusqueda = generarParamsBusqueda()

        // Si no hay parámetros para hacer una búsqueda, no hacer nada
        if(paramsBusqueda) {
            navigate(`/busqueda?${paramsBusqueda}`)
        }
    }

    function generarParamsBusqueda() {

        const parametros = new URLSearchParams()
        // Esto se podría hacer mejor con un Object.entries pero no sé si vale la pena
        if (ubicacionText) {
            parametros.append("ubicacion", ubicacionText)
        }
        if (PrecioMinText) {
            parametros.append("precioMin", PrecioMinText)
        }
        if (PrecioMaxText) {
            parametros.append("precioMax", PrecioMaxText)
        }
        if (cantidadHuespedesText) {
            parametros.append("cantidadHuespedes", cantidadHuespedesText)
        }
        parametros.append("page", page ?? "1")
        parametros.append("limit", process.env.REACT_APP_ALOJAMIENTO_PAGINACION_LIMIT)

        for (let value of checkedCaracteristicas) {
            parametros.append("caracteristicas", value.toString())
        }

        return new URLSearchParams(parametros).toString()
    }

    function handleClose() {
        setAnchorElCaracteristica(null)
    }

    return (
        <>
            <Paper
                sx={{
                    // No es que esté completo esto, se puede seguir ajustando
                    p: '8px',
                    display: 'flex',
                    flexDirection: { xs: "column", md: "row" },
                    alignItems: 'center',
                    borderRadius: '28px',
                    gap: '8px',
                    width: {xs: 200, md: 1000},
                    margin: 'auto',
                    marginY: {xs: 10, md: 50},
                }}
                elevation={2}>
                <TextField
                    type="search"
                    value={ubicacionText}
                    onChange={(e) => setUbicacionText(e.target.value)}
                    label="Ubicación"
                    fullWidth
                    size="small"
                    sx={{outlineWidth:0}}
                />
                <TextField
                    type="number"
                    value={PrecioMinText}
                    onChange={(e) => setPrecioMinText(e.target.value)}
                    label="Precio mínimo"
                    fullWidth
                    size="small"
                />
                <TextField
                    type="number"
                    value={PrecioMaxText}
                    onChange={(e) => setPrecioMaxText(e.target.value)}
                    label="Precio máximo"
                    fullWidth
                    size="small"
                />
                <TextField
                    type="number"
                    value={cantidadHuespedesText}
                    onChange={(e) => setCantidadHuespedesText(e.target.value)}
                    label="Cantidad huéspedes"
                    fullWidth
                    size="small"
                />
                <Button
                    sx={{ height: "40px" }}
                    variant="outlined"
                    onClick={handleClick}
                    fullWidth
                >Otros Filtros</Button>
                <IconButton
                    aria-label="Botón de buscar"
                    sx={{
                        height: "40px",
                        backgroundColor: "primary.main",
                        color: "primary.contrastText",
                        '&:hover': {
                            backgroundColor: "primary.dark",
                        },
                    }}
                    onClick={handleSearchClick}
                >
                    <Search />
                </IconButton>
                <CaracteristicasPopover
                    anchorEl={anchorElCaracteristicas}
                    open={openCaracteristicasPopover}
                    handleClose={handleClose}
                    handleToggle={handleToggleCaracteristicas}
                    checked={checkedCaracteristicas}
                />
            </Paper>
        </>
    )
}