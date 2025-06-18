import './App.css';
import { createTheme, ThemeProvider } from "@mui/material";
import { BrowserRouter } from "react-router-dom"
import { Routes, Route } from "react-router-dom";
import { Layout } from './features/layout/Layout';
import { HomePage } from './features/homepage/HomePage';
import { Alojamiento } from './features/alojamiento/Alojamiento';

const theme = createTheme({
  palette: {
    primary: {
      main: '#B03A5F',
    }
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="/alojamiento/:id" element={<Alojamiento />} />
            {/* Agregar más rutas que tengan el layout*/}
          </Route>
          {/* Acá se pueden agregar rutas que no tengan el layout predeterminado*/}
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App;
