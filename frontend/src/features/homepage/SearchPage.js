import { SearchBar } from "../../components/searchbar/SearchBar";
import { useEffect, useState } from "react"
import { getAlojamientos } from "../../api/api"
import { useSearchParams } from "react-router"

export function SearchPage() {
    const [searchParams] = useSearchParams()
    const [resultadoBusqueda, setResultadoBusqueda] = useState(null)

    useEffect(() => {
        if (searchParams.toString()) {
            console.log("entró con el valor: " + searchParams.toString());

            getAlojamientos(searchParams).then(setResultadoBusqueda)

        }
    }, [searchParams])

    return (
        <>
            <SearchBar
                page={searchParams.get("page")}
            ></SearchBar>
            {resultadoBusqueda ? resultadoBusqueda.data.map((alojamiento, index) => {
                return <p key={index}>{alojamiento.nombre}</p>
            }) : ""}
            {/* <Paginacion></Paginacion> */}

        </>
    )
}