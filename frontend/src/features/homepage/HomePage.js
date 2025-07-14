import { Box } from "@mui/material"
import { SearchBar } from "../../components/searchbar/SearchBar"

export function HomePage() {

        return <>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                <SearchBar />
            </Box>

        </>
    }