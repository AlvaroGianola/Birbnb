import axios from "axios"

export async function getAlojamientos(query) {
    const cantHuespedesMax = query.filters.cantHuespedesMax
    console.log(`buscando: cantidadHuespedes ${cantHuespedesMax}`);
    
    const response = await axios.get("https://6c11b56e-cf74-46d3-a8a3-661e778d68ce.mock.pstmn.io/alojamientos")
    console.log("lo que llegó es: "+ JSON.stringify(response.data));
    
    return response.data
}