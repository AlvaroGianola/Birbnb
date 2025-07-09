import { createTheme, ThemeProvider } from "@mui/material";
import { BrowserRouter } from "react-router-dom"
import { Routes, Route } from "react-router-dom";
import { Layout } from './features/layout/Layout';
import { HomePage } from './features/homepage/HomePage';
import { Alojamiento } from './features/alojamiento/Alojamiento';
import { ErrorPage } from './features/errorPage/ErrorPage';
import BusquedaPage from "./components/alojsPreview/ListAlojs";
import { KeycloakProvider } from "./store/KeycloakProvider";
import { Reservas } from "./features/reservas/Reservas";

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#B03A5F',
    }
  },
  shape: {
    borderRadius: 16
  }
});

const darkTheme = createTheme({ 
  palette: { 
    mode: 'dark'
  } 
});

function App() {

  return (
    <KeycloakProvider>
      <ThemeProvider theme={lightTheme}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="/alojamiento/:id" element={<Alojamiento />} />
              {/* Agregar más rutas que tengan el layout*/}
              <Route path="/busqueda" element={<BusquedaPage />} />
              <Route path="/reservas" element={<Reservas />} />
              {/* Rutas de ejemplo, se pueden eliminar o modificar */}
            </Route>
            <Route path="*" element={<ErrorPage />} />
            {/* Acá se pueden agregar rutas que no tengan el layout predeterminado*/}
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </KeycloakProvider>
  )
}

export default App;
