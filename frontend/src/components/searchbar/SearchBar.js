import { useState } from "react"
import { Button, TextField } from "@mui/material"
import "./SearchBar.css"

export function SearchBar() {
    const [searchText, setSearchText] = useState("")

    return (
        <div className="search">
            <TextField type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Buscar alojamiento"
            />
            <Button variant="outlined">Buscar</Button>
        </div>
    )
}