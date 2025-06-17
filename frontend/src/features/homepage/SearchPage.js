import { SearchBar } from "../../components/searchbar/SearchBar";
import { useEffect, useState } from "react"
import { getAlojamientos } from "../../api/api"
import { useSearchParams } from "react-router"

export function SearchPage() {
    const [searchParams] = useSearchParams()
    const [resultadoBusqueda, setResultadoBusqueda] = useState(null)

    useEffect(() => {
        async function cargarAlojamientos() {
            const cant = searchParams.get("cantidadHuespedes")
            const query = {
                filters: {
                    cantHuespedesMax: cant
                }
            }
            const alojamientos = await getAlojamientos(query)
            setResultadoBusqueda(alojamientos)
        }
        if (searchParams.toString()) {
            console.log("entró con el valor: " + searchParams.toString());

            cargarAlojamientos()
        }
    }, [searchParams])

    return (
        <>
            <SearchBar
                page={searchParams.page ? searchParams.page : "1"}
                limit={searchParams.limit ? searchParams.page : "10"}
            ></SearchBar>
            {resultadoBusqueda ? resultadoBusqueda.data.map((alojamiento, index) => {
                return <p key={index}>{alojamiento.nombre}</p>
            }) : ""}
            {/* <Paginacion></Paginacion> */}

        </>
    )
}