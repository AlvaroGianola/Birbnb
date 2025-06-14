import './App.css';
import {createTheme, ThemeProvider} from "@mui/material";
import {BrowserRouter} from "react-router-dom"
import { Routes, Route } from "react-router-dom";
import { Layout } from './features/layout/Layout';
import { HomePage } from './features/homepage/HomePage';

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
          <Route path="/" element={<Layout/>}>
            <Route index element={<HomePage/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
