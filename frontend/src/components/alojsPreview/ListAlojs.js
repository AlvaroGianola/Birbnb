import React, { useState, useEffect, useMemo } from 'react';
import './ListAlojs.css';
import AlojPreview from './AlojPreview';
//import axios from 'axios';
import { useSearchParams, useNavigate } from "react-router-dom";
//import { get } from 'mongoose';
import { getAlojamientosMock } from './mockAlojs';
import { SearchBar } from '../searchbar/SearchBar';

const BusquedaPage = () => {
  const [loading, setLoading] = useState(false);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [alojamientos, setAlojamientos] = useState([]);
  const [totalPaginas, setTotalPaginas] = useState(1);

  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");

  const filtros = useMemo(() => ({
    ubicacion: searchParams.get("ubicacion") || "",
    precioMin: searchParams.get("precioMin") || "",
    precioMax: searchParams.get("precioMax") || "",
    huespedes: searchParams.get("cantidadHuespedes") || "",
  }), [searchParams]);

  const filtrosAplicados = Object.entries(filtros)
    .filter(([_, valor]) => valor !== "")
    .map(([clave, valor]) => `${clave}: ${valor}`)
    .join(" | ");

  useEffect(() => {
    const fetchAlojamientos = async () => {
      setLoading(true);
      try {
        const response = await getAlojamientosMock(filtros, page, limit);
        /*axios.get("http://localhost:3001/busqueda", {
          params: {
            ...filtros,
            page,
            limit,
          },
        });*/
        setAlojamientos(response.data.alojamientos);
        setTotalPaginas(response.data.totalPaginas);
      } catch (error) {
        console.error("Error al obtener alojamientos:", error);
      }
      finally {
      setLoading(false); // <--- DESACTIVAR loading, pase lo que pase
    }
    };

    fetchAlojamientos();
  }, [filtros, page, limit]);

  const cambiarPagina = (nuevaPagina) => {
    const nuevosParams = new URLSearchParams(searchParams);
    nuevosParams.set("page", nuevaPagina);
    navigate(`/busqueda?${nuevosParams.toString()}`);
  };

  return (
    
    <div className="list-alojamientos">
      <SearchBar/>
      <h2> {filtrosAplicados ? "Filtros: "+filtrosAplicados : "Todos los alojamientos disponibles"}</h2>

      <div className="alojamientos-container">
        {loading ? (
          <p>Cargando alojamientos...</p>
        ) : alojamientos.length === 0 ? (
          <p>No se encontraron alojamientos con los filtros seleccionados.</p>
        ) : (
          alojamientos.map((alojamiento) => (
            <AlojPreview alojamiento={alojamiento} key={alojamiento.id} />
          ))
        )}
      </div>
      

      <div className="footer-paginacion">
        <button
          disabled={page <= 1}
          onClick={() => cambiarPagina(page - 1)}
        >
          ← Anterior
        </button>
        <span>Página {page} de {totalPaginas}</span>
        <button
          disabled={page >= totalPaginas}
          onClick={() => cambiarPagina(page + 1)}
        >
          Siguiente →
        </button>
      </div>
    </div>
  );
};

export default BusquedaPage;
